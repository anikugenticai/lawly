// ─── Types ───────────────────────────────────────────────────────────────────

export type Tier = "Bronze" | "Silver" | "Gold" | "Platinum";
export type ContractStatus = "Sent" | "Client Signed" | "Completed" | "Voided";
export type UserRole = "Admin" | "Sales";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  lastActive: string;
}

export interface Contract {
  id: string;
  clientName: string;
  clientEmail: string;
  tier: Tier;
  salesRepId: string;
  salesRepName: string;
  sentDate: string;
  status: ContractStatus;
  fileName: string;
  marketingAuth: boolean;
  cloneAccelerator: boolean;
  investorDiscount: boolean;
  bonusCloneRecipient: boolean;
  bonusRecipientName?: string;
  bonusRecipientEmail?: string;
  signingTimeline: SigningEvent[];
}

export interface SigningEvent {
  label: string;
  completedAt: string | null;
}

// ─── Users ───────────────────────────────────────────────────────────────────

export const USERS: User[] = [
  {
    id: "u1",
    name: "Rich Ruggiero",
    email: "rich@cloneengine.com",
    role: "Admin",
    lastActive: "2026-04-12",
  },
  {
    id: "u2",
    name: "Erin Lawless",
    email: "erin@cloneengine.com",
    role: "Admin",
    lastActive: "2026-04-12",
  },
  {
    id: "u3",
    name: "Joe Campanella",
    email: "joe@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-11",
  },
  {
    id: "u4",
    name: "Kenyatta Reddick",
    email: "kenyatta@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-10",
  },
  {
    id: "u5",
    name: "Pete Pru",
    email: "pete@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-12",
  },
  {
    id: "u6",
    name: "Jenni Lynn",
    email: "jenni@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-12",
  },
  {
    id: "u7",
    name: "Jorge Moral",
    email: "jorge@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-09",
  },
  {
    id: "u8",
    name: "Philip Tete",
    email: "philip@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-08",
  },
  {
    id: "u9",
    name: "Janine Gunawardana",
    email: "janine@cloneengine.com",
    role: "Sales",
    lastActive: "2026-04-07",
  },
];

// ─── Contracts ────────────────────────────────────────────────────────────────

export const CONTRACTS: Contract[] = [
  {
    id: "c001",
    clientName: "John Smith",
    clientEmail: "john.smith@email.com",
    tier: "Gold",
    salesRepId: "u6",
    salesRepName: "Jenni Lynn",
    sentDate: "2026-04-12",
    status: "Completed",
    fileName: "Clone_Gold_SmithJohn_20260412_Jenni",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-12T10:14:00Z" },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: "2026-04-12T14:32:00Z" },
    ],
  },
  {
    id: "c002",
    clientName: "Maria Davis",
    clientEmail: "maria.davis@gmail.com",
    tier: "Platinum",
    salesRepId: "u7",
    salesRepName: "Jorge Moral",
    sentDate: "2026-04-10",
    status: "Completed",
    fileName: "Clone_Platinum_DavisMaria_20260410_Jorge",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: true,
    bonusCloneRecipient: true,
    bonusRecipientName: "Carlos Davis",
    bonusRecipientEmail: "carlos.davis@gmail.com",
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-10T09:05:00Z" },
      { label: "Recipient Signed", completedAt: "2026-04-10T11:22:00Z" },
      { label: "Rich Countersigned", completedAt: "2026-04-10T15:00:00Z" },
    ],
  },
  {
    id: "c003",
    clientName: "Robert Johnson",
    clientEmail: "rjohnson@company.com",
    tier: "Silver",
    salesRepId: "u5",
    salesRepName: "Pete Pru",
    sentDate: "2026-04-11",
    status: "Client Signed",
    fileName: "Clone_Silver_JohnsonRobert_20260411_Pete",
    marketingAuth: true,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-11T13:45:00Z" },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c004",
    clientName: "Anna Williams",
    clientEmail: "anna.w@outlook.com",
    tier: "Bronze",
    salesRepId: "u4",
    salesRepName: "Kenyatta Reddick",
    sentDate: "2026-04-09",
    status: "Client Signed",
    fileName: "Clone_Bronze_WilliamsAnna_20260409_Kenyatta",
    marketingAuth: false,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-10T08:30:00Z" },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c005",
    clientName: "James Brown",
    clientEmail: "jbrown@brownco.com",
    tier: "Gold",
    salesRepId: "u8",
    salesRepName: "Philip Tete",
    sentDate: "2026-04-11",
    status: "Sent",
    fileName: "Clone_Gold_BrownJames_20260411_Philip",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c006",
    clientName: "Sarah Jones",
    clientEmail: "sarah.jones@gmail.com",
    tier: "Platinum",
    salesRepId: "u3",
    salesRepName: "Joe Campanella",
    sentDate: "2026-04-08",
    status: "Completed",
    fileName: "Clone_Platinum_JonesSarah_20260408_Joe",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: true,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-08T10:00:00Z" },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: "2026-04-09T09:15:00Z" },
    ],
  },
  {
    id: "c007",
    clientName: "Mike Garcia",
    clientEmail: "mike.garcia@mgarcia.com",
    tier: "Silver",
    salesRepId: "u6",
    salesRepName: "Jenni Lynn",
    sentDate: "2026-04-12",
    status: "Sent",
    fileName: "Clone_Silver_GarciaMike_20260412_Jenni",
    marketingAuth: true,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c008",
    clientName: "Lisa Martinez",
    clientEmail: "lisa.m@hotmail.com",
    tier: "Bronze",
    salesRepId: "u9",
    salesRepName: "Janine Gunawardana",
    sentDate: "2026-04-07",
    status: "Voided",
    fileName: "Clone_Bronze_MartinezLisa_20260407_Janine",
    marketingAuth: false,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c009",
    clientName: "David Anderson",
    clientEmail: "d.anderson@corp.io",
    tier: "Gold",
    salesRepId: "u7",
    salesRepName: "Jorge Moral",
    sentDate: "2026-04-06",
    status: "Sent",
    fileName: "Clone_Gold_AndersonDavid_20260406_Jorge",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: false,
    bonusCloneRecipient: true,
    bonusRecipientName: "Tanya Anderson",
    bonusRecipientEmail: "tanya.anderson@corp.io",
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c010",
    clientName: "Emily Taylor",
    clientEmail: "emily.taylor@taylorhomes.com",
    tier: "Platinum",
    salesRepId: "u5",
    salesRepName: "Pete Pru",
    sentDate: "2026-04-05",
    status: "Completed",
    fileName: "Clone_Platinum_TaylorEmily_20260405_Pete",
    marketingAuth: true,
    cloneAccelerator: true,
    investorDiscount: true,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: "2026-04-06T08:00:00Z" },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: "2026-04-07T10:30:00Z" },
    ],
  },
  {
    id: "c011",
    clientName: "Chris Thomas",
    clientEmail: "chris.t@telectronics.net",
    tier: "Silver",
    salesRepId: "u4",
    salesRepName: "Kenyatta Reddick",
    sentDate: "2026-04-04",
    status: "Voided",
    fileName: "Clone_Silver_ThomasChris_20260404_Kenyatta",
    marketingAuth: false,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
  {
    id: "c012",
    clientName: "Patricia Jackson",
    clientEmail: "pjackson@pjgroup.com",
    tier: "Bronze",
    salesRepId: "u8",
    salesRepName: "Philip Tete",
    sentDate: "2026-04-03",
    status: "Sent",
    fileName: "Clone_Bronze_JacksonPatricia_20260403_Philip",
    marketingAuth: true,
    cloneAccelerator: false,
    investorDiscount: false,
    bonusCloneRecipient: false,
    signingTimeline: [
      { label: "Client Signed", completedAt: null },
      { label: "Recipient Signed", completedAt: null },
      { label: "Rich Countersigned", completedAt: null },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getContractsByRep(repId: string): Contract[] {
  return CONTRACTS.filter((c) => c.salesRepId === repId);
}

export function getContractById(id: string): Contract | undefined {
  return CONTRACTS.find((c) => c.id === id);
}

export function getDashboardStats() {
  const total = CONTRACTS.length;
  const pending = CONTRACTS.filter(
    (c) => c.status === "Sent" || c.status === "Client Signed"
  ).length;
  const completed = CONTRACTS.filter((c) => c.status === "Completed").length;
  const voided = CONTRACTS.filter((c) => c.status === "Voided").length;
  const recent = [...CONTRACTS]
    .sort((a, b) => (a.sentDate < b.sentDate ? 1 : -1))
    .slice(0, 5);
  return { total, pending, completed, voided, recent };
}

// Roles available for the role switcher
export const DEMO_ROLES = [
  { userId: "u2", name: "Erin Lawless", role: "Admin" as UserRole },
  { userId: "u6", name: "Jenni Lynn", role: "Sales" as UserRole },
];
