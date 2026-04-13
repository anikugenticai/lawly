"use client";

import { use } from "react";
import Link from "next/link";
import { getContractById } from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";
import TierBadge from "@/components/TierBadge";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const contract = getContractById(id);

  if (!contract) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Contract not found.</p>
        <Link href="/contracts" className="text-sm text-gray-900 underline mt-2 inline-block">
          ← Back to Contracts
        </Link>
      </div>
    );
  }

  const signingSteps = contract.signingTimeline.filter(
    (s) => !(s.label === "Recipient Signed" && !contract.bonusCloneRecipient)
  );

  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/contracts" className="hover:text-gray-700 transition-colors">
          Contracts
        </Link>
        <span>/</span>
        <span className="text-gray-700 font-medium">{contract.id.toUpperCase()}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{contract.clientName}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{contract.clientEmail}</p>
        </div>
        <StatusBadge status={contract.status} />
      </div>

      {/* Metadata card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Contract Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Tier</p>
            <TierBadge tier={contract.tier} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Sales Rep</p>
            <p className="text-sm font-medium text-gray-900">{contract.salesRepName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Sent Date</p>
            <p className="text-sm text-gray-700">{contract.sentDate}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">File Name</p>
            <p className="text-xs font-mono text-gray-600 break-all">{contract.fileName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Marketing Auth</p>
            <p className="text-sm text-gray-700">{contract.marketingAuth ? "Yes" : "No"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Clone Accelerator</p>
            <p className="text-sm text-gray-700">{contract.cloneAccelerator ? "Yes" : "No"}</p>
          </div>
          {contract.investorDiscount && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Investor Discount</p>
              <p className="text-sm text-gray-700">Applied</p>
            </div>
          )}
          {contract.bonusCloneRecipient && (
            <div className="col-span-2">
              <p className="text-xs text-gray-400 mb-1">Bonus Clone Recipient</p>
              <p className="text-sm text-gray-700">
                {contract.bonusRecipientName}{" "}
                <span className="text-gray-400">({contract.bonusRecipientEmail})</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Signing Timeline */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-5">Signing Timeline</h2>
        <div className="relative">
          {signingSteps.map((event, i) => {
            const done = !!event.completedAt;
            const isLast = i === signingSteps.length - 1;
            return (
              <div key={event.label} className="flex gap-4">
                {/* Line + dot */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                      done
                        ? "bg-green-500 border-green-500"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    {done ? (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-gray-200" />
                    )}
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 flex-1 my-1 ${done ? "bg-green-200" : "bg-gray-100"}`} />
                  )}
                </div>
                {/* Content */}
                <div className="pb-6">
                  <p className={`text-sm font-medium ${done ? "text-gray-900" : "text-gray-400"}`}>
                    {event.label}
                  </p>
                  {done && event.completedAt ? (
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(event.completedAt)}</p>
                  ) : (
                    <p className="text-xs text-gray-300 mt-0.5">Pending</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          className="flex items-center gap-2 border border-gray-200 bg-white text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View in PandaDoc
        </button>
        <button
          className="flex items-center gap-2 border border-gray-200 bg-white text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          Open in Drive
        </button>
      </div>
    </div>
  );
}
