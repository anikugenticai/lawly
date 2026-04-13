import { ContractStatus } from "@/lib/mockData";

const config: Record<
  ContractStatus,
  { label: string; className: string }
> = {
  Completed: {
    label: "Completed",
    className: "bg-green-100 text-green-700 border border-green-200",
  },
  "Client Signed": {
    label: "Client Signed",
    className: "bg-blue-100 text-blue-700 border border-blue-200",
  },
  Sent: {
    label: "Sent",
    className: "bg-amber-100 text-amber-700 border border-amber-200",
  },
  Voided: {
    label: "Voided",
    className: "bg-gray-100 text-gray-500 border border-gray-200",
  },
};

export default function StatusBadge({ status }: { status: ContractStatus }) {
  const { label, className } = config[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
