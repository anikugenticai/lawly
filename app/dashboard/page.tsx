"use client";

import Link from "next/link";
import { useRole } from "@/lib/roleContext";
import { CONTRACTS, getDashboardStats } from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";
import TierBadge from "@/components/TierBadge";

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { role, userId } = useRole();
  const contracts = role === "Admin" ? CONTRACTS : CONTRACTS.filter((c) => c.salesRepId === userId);

  const total = contracts.length;
  const pending = contracts.filter(
    (c) => c.status === "Sent" || c.status === "Client Signed"
  ).length;
  const completed = contracts.filter((c) => c.status === "Completed").length;
  const voided = contracts.filter((c) => c.status === "Voided").length;
  const recent = [...contracts]
    .sort((a, b) => (a.sentDate < b.sentDate ? 1 : -1))
    .slice(0, 5);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Contract activity overview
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

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total This Month" value={total} color="text-gray-900" />
        <StatCard label="Pending Signatures" value={pending} color="text-amber-600" />
        <StatCard label="Completed" value={completed} color="text-green-600" />
        <StatCard label="Voided" value={voided} color="text-gray-400" />
      </div>

      {/* Recent Contracts */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Contracts</h2>
          <Link
            href="/contracts"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            View all →
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Client
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Tier
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Rep
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Sent
              </th>
              <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {recent.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <Link
                    href={`/contracts/${c.id}`}
                    className="font-medium text-gray-900 hover:text-gray-600 text-sm"
                  >
                    {c.clientName}
                  </Link>
                  <p className="text-xs text-gray-400">{c.clientEmail}</p>
                </td>
                <td className="px-6 py-4">
                  <TierBadge tier={c.tier} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {c.salesRepName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {c.sentDate}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={c.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
