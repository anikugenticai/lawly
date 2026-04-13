"use client";

import { useState } from "react";
import { useRole } from "@/lib/roleContext";
import { Tier } from "@/lib/mockData";

const STEPS = ["Client Info", "Deal Config", "Review", "Confirmation"];

const TIERS: Tier[] = ["Bronze", "Silver", "Gold", "Platinum"];

interface FormData {
  clientName: string;
  clientEmail: string;
  tier: Tier | "";
  marketingAuth: boolean;
  cloneAccelerator: boolean;
  investorDiscount: boolean;
  investorConfirmed: boolean;
  bonusCloneRecipient: boolean;
  bonusRecipientName: string;
  bonusRecipientEmail: string;
}

const empty: FormData = {
  clientName: "",
  clientEmail: "",
  tier: "",
  marketingAuth: true,
  cloneAccelerator: false,
  investorDiscount: false,
  investorConfirmed: false,
  bonusCloneRecipient: false,
  bonusRecipientName: "",
  bonusRecipientEmail: "",
};

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center mb-8">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
                  done
                    ? "bg-gray-900 border-gray-900 text-white"
                    : active
                    ? "border-gray-900 text-gray-900 bg-white"
                    : "border-gray-200 text-gray-300 bg-white"
                }`}
              >
                {done ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium whitespace-nowrap ${
                  active ? "text-gray-900" : done ? "text-gray-600" : "text-gray-300"
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-3 mb-5 rounded ${
                  done ? "bg-gray-900" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Toggle({ label, description, value, onChange }: {
  label: string;
  description?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between py-4 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors ml-4 ${
          value ? "bg-gray-900" : "bg-gray-200"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function Step1({ data, onChange }: { data: FormData; onChange: (d: Partial<FormData>) => void }) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Client Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.clientName}
          onChange={(e) => onChange({ clientName: e.target.value })}
          placeholder="John Smith"
          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Client Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={data.clientEmail}
          onChange={(e) => onChange({ clientEmail: e.target.value })}
          placeholder="john@example.com"
          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
        />
      </div>
    </div>
  );
}

function Step2({ data, onChange }: { data: FormData; onChange: (d: Partial<FormData>) => void }) {
  return (
    <div>
      {/* Tier */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tier <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-4 gap-3">
          {TIERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange({ tier: t })}
              className={`border-2 rounded-lg py-3 text-sm font-semibold transition-all ${
                data.tier === t
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="bg-gray-50 rounded-xl px-5 py-1 mb-4">
        <Toggle
          label="Marketing Authorization"
          description="Client authorizes use in marketing materials"
          value={data.marketingAuth}
          onChange={(v) => onChange({ marketingAuth: v })}
        />
        <Toggle
          label="Clone Accelerator"
          description="Includes the Clone Accelerator add-on"
          value={data.cloneAccelerator}
          onChange={(v) => onChange({ cloneAccelerator: v })}
        />
      </div>

      {/* Investor Discount */}
      <div className="bg-gray-50 rounded-xl px-5 py-4 mb-4">
        <div className="flex items-start gap-3">
          <input
            id="investor"
            type="checkbox"
            checked={data.investorDiscount}
            onChange={(e) => onChange({ investorDiscount: e.target.checked, investorConfirmed: false })}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
          />
          <div>
            <label htmlFor="investor" className="text-sm font-medium text-gray-900 cursor-pointer">
              Investor Discount
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Apply the investor pricing tier. Requires confirmation below.
            </p>
          </div>
        </div>
        {data.investorDiscount && (
          <div className="mt-3 pl-7">
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              <input
                id="investorConfirm"
                type="checkbox"
                checked={data.investorConfirmed}
                onChange={(e) => onChange({ investorConfirmed: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
              />
              <label htmlFor="investorConfirm" className="text-xs text-amber-800 cursor-pointer">
                I confirm this client qualifies for investor pricing and this discount has been approved.
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Bonus Clone Recipient */}
      <div className="bg-gray-50 rounded-xl px-5 py-1">
        <Toggle
          label="Bonus Clone Recipient"
          description="Add a secondary recipient for the bonus clone slot"
          value={data.bonusCloneRecipient}
          onChange={(v) => onChange({ bonusCloneRecipient: v })}
        />
        {data.bonusCloneRecipient && (
          <div className="pb-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Recipient Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={data.bonusRecipientName}
                onChange={(e) => onChange({ bonusRecipientName: e.target.value })}
                placeholder="Jane Doe"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Recipient Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={data.bonusRecipientEmail}
                onChange={(e) => onChange({ bonusRecipientEmail: e.target.value })}
                placeholder="jane@example.com"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}

function Step3({ data }: { data: FormData }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">
        Review the details below before sending the contract to PandaDoc.
      </p>
      <div className="bg-gray-50 rounded-xl px-5 py-1 mb-4">
        <ReviewRow label="Client Name" value={data.clientName} />
        <ReviewRow label="Client Email" value={data.clientEmail} />
        <ReviewRow label="Tier" value={data.tier || "—"} />
      </div>
      <div className="bg-gray-50 rounded-xl px-5 py-1 mb-4">
        <ReviewRow label="Marketing Authorization" value={data.marketingAuth ? "Yes" : "No"} />
        <ReviewRow label="Clone Accelerator" value={data.cloneAccelerator ? "Yes" : "No"} />
        <ReviewRow label="Investor Discount" value={data.investorDiscount ? "Yes (confirmed)" : "No"} />
        <ReviewRow
          label="Bonus Clone Recipient"
          value={data.bonusCloneRecipient ? `${data.bonusRecipientName} (${data.bonusRecipientEmail})` : "No"}
        />
      </div>
      <div className="bg-gray-50 rounded-xl px-5 py-3">
        <p className="text-xs text-gray-500">
          Estimated file name:{" "}
          <span className="font-mono text-gray-700">
            Clone_{data.tier}_{data.clientName.replace(/\s+/g, "")}_{new Date().toISOString().slice(0, 10).replace(/-/g, "")}
          </span>
        </p>
      </div>
    </div>
  );
}

function Step4({ data }: { data: FormData }) {
  return (
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">
        Contract sent to {data.clientName}
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        {data.clientEmail} will receive a PandaDoc signing link shortly.
      </p>

      {/* Fake PandaDoc card */}
      <div className="border border-gray-200 rounded-xl bg-white p-5 text-left max-w-sm mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-[#1A9F6B] rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">P</span>
          </div>
          <span className="text-sm font-semibold text-gray-700">PandaDoc</span>
          <span className="ml-auto text-xs text-amber-600 font-medium bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
            Awaiting signature
          </span>
        </div>
        <p className="text-xs font-mono text-gray-500 mb-1">
          Clone_{data.tier}_{data.clientName.replace(/\s+/g, "")}_{new Date().toISOString().slice(0, 10).replace(/-/g, "")}
        </p>
        <p className="text-xs text-gray-400">Sent to {data.clientEmail}</p>
        <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
          <div className="flex-1 text-center">
            <p className="text-xs text-gray-400">Client</p>
            <p className="text-xs font-medium text-amber-600 mt-0.5">Pending</p>
          </div>
          {data.bonusCloneRecipient && (
            <div className="flex-1 text-center border-l border-gray-100">
              <p className="text-xs text-gray-400">Recipient</p>
              <p className="text-xs font-medium text-amber-600 mt-0.5">Pending</p>
            </div>
          )}
          <div className="flex-1 text-center border-l border-gray-100">
            <p className="text-xs text-gray-400">Rich</p>
            <p className="text-xs font-medium text-gray-300 mt-0.5">Waiting</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewContractPage() {
  const { name } = useRole();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(empty);
  const [error, setError] = useState("");

  function update(patch: Partial<FormData>) {
    setData((d) => ({ ...d, ...patch }));
    setError("");
  }

  function validate(): string {
    if (step === 0) {
      if (!data.clientName.trim()) return "Client name is required.";
      if (!data.clientEmail.trim() || !data.clientEmail.includes("@"))
        return "A valid client email is required.";
    }
    if (step === 1) {
      if (!data.tier) return "Please select a tier.";
      if (data.investorDiscount && !data.investorConfirmed)
        return "You must confirm the investor discount eligibility.";
      if (data.bonusCloneRecipient) {
        if (!data.bonusRecipientName.trim()) return "Bonus recipient name is required.";
        if (!data.bonusRecipientEmail.trim() || !data.bonusRecipientEmail.includes("@"))
          return "A valid bonus recipient email is required.";
      }
    }
    return "";
  }

  function next() {
    const err = validate();
    if (err) { setError(err); return; }
    setStep((s) => s + 1);
  }

  function back() {
    setError("");
    setStep((s) => s - 1);
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">New Contract</h1>
        <p className="text-gray-500 text-sm mt-0.5">Sending as {name}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <StepIndicator current={step} />

        {step === 0 && <Step1 data={data} onChange={update} />}
        {step === 1 && <Step2 data={data} onChange={update} />}
        {step === 2 && <Step3 data={data} />}
        {step === 3 && <Step4 data={data} />}

        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
            {error}
          </p>
        )}

        {step < 3 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={next}
              className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
            >
              {step === 2 ? "Send Contract" : "Continue →"}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex justify-center mt-8 pt-6 border-t border-gray-100">
            <a
              href="/contracts"
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              ← Back to Contracts
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
