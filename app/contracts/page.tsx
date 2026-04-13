"use client";

import { useState } from "react";
import Link from "next/link";
import { useRole } from "@/lib/roleContext";
import { CONTRACTS, ContractStatus, Tier } from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";
import TierBadge from "@/components/TierBadge";

const TIERS: Tier[] = ["Bronze", "Silver", "Gold", "Platinum"];
const STATUSES: ContractStatus[] = ["Sent", "Client Signed", "Completed", "Voided"];

export default function ContractsPage() {
  const { role, userId } = useRole();
  const [filterTier, setFilterTier] = useState<Tier | "">("");
  const [filterStatus, setFilterStatus] = useState<ContractStatus | "">("");
  const [filterRep, setFilterRep] = useState("");

  const base = role === "Admin"
    ? CONTRACTS
    : CONTRACTS.filter((c) => c.salesRepId === userId);

  const filtered = base.filter((c) => {
    if (filterTier && c.tier !== filterTier) return false;
    if (filterStatus && c.status !== filterStatus) return false;
    if (filterRep && !c.salesRepName.toLowerCase().includes(filterRep.toLowerCase())) return false;
    return true;
  });

  const reps = Array.from(new Set(base.map((c) => c.salesRepName))).sort();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contracts</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {role === "Admin" ? "All contracts" : "Your contracts"}
            {" — "}{filtered.length} shown
          </p>
        </div>
        <Link
          href="/contracts/new"
          className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Contract
        </Link>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-5">
        <select
          value={filterTier}
          onChange={(e) => setFilterTier(e.target.value as Tier | "")}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          <option value="">All Tiers</option>
          {TIERS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as ContractStatus | "")}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {role === "Admin" && (
          <select
            value={filterRep}
            onChange={(e) => setFilterRep(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
          >
            <option value="">All Reps</option>
            {reps.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        )}

        {(filterTier || filterStatus || filterRep) && (
          <button
            onClick={() => { setFilterTier(""); setFilterStatus(""); setFilterRep(""); }}
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Contract ID
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Client
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Tier
              </th>
              {role === "Admin" && (
                <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                  Sales Rep
                </th>
              )}
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Sent Date
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Status
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length === 0 && (
              <tr>
                <td colSpan={role === "Admin" ? 7 : 6} className="px-6 py-12 text-center text-sm text-gray-400">
                  No contracts match your filters.
                </td>
              </tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-gray-400">
                  {c.id.toUpperCase()}
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-gray-900">{c.clientName}</p>
                  <p className="text-xs text-gray-400">{c.clientEmail}</p>
                </td>
                <td className="px-6 py-4">
                  <TierBadge tier={c.tier} />
                </td>
                {role === "Admin" && (
                  <td className="px-6 py-4 text-sm text-gray-600">{c.salesRepName}</td>
                )}
                <td className="px-6 py-4 text-sm text-gray-500">{c.sentDate}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={c.status} />
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/contracts/${c.id}`}
                    className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
                  >
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
