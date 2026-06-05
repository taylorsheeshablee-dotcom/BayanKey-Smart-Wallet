export type MvpRecord = { id: string; name: string; primary: string; region: string; status: string; amount: string; hash: string; fields: readonly string[] };
export type ProjectConfig = typeof project;
export const project = {
  logo: { mark: "BK", symbol: "wallet", label: "Bayan key mark" },
  title: "BayanKey Smart Wallet",
  product: "BayanKey Smart Wallet",
  subtitle: "A low-bandwidth Stellar wallet guard for unbanked Filipinos with SMS commands, trustline onboarding, daily caps, and guardian recovery.",
  impact: "Feature-phone and low-data users can receive aid, remittances, and merchant payments while building a verifiable financial footprint.",
  problem: "Many rural and low-income Filipinos lack bank access, reliable mobile data, secure key custody, and affordable payment tools.",
  accent: "#6d28d9",
  asset: "XLM, USDC, and PHPC-style assets with trustline onboarding",
  rail: "Fee-sponsored wallet operations and SAC payment guard",
  contract: "LiteWalletGuard",
  users: ["Feature-phone user", "Sari-sari store", "Barangay registrar", "Guardian signer"],
  metrics: [
    { value: "SMS", label: "primary command channel" },
    { value: "2/3", label: "guardian recovery threshold" },
    { value: "Daily cap", label: "risk guard for merchant payments" }
  ],
  features: [
    "Wallet profile with barangay verifier and phone hash",
    "SMS command parser for SEND, BAL, TRUST, and HELP",
    "Daily spend cap enforced by Soroban guard",
    "Guardian recovery approval workflow",
    "Trustline onboarding checklist for USDC and PHPC-style assets"
  ],
  workflow: [
    { title: "Enroll wallet", body: "Barangay verifier registers phone hash, wallet address, daily cap, and guardian threshold." },
    { title: "Create command", body: "User sends an SMS command that is parsed into a payment, balance, trustline, or recovery action." },
    { title: "Guard transaction", body: "Contract checks daily cap, wallet status, and authorized guardian state before approving risky operations." },
    { title: "Recover safely", body: "Guardian signatures update the recovery state without exposing private keys to support agents." }
  ],
  records: [
    { id: "BKEY-BAT-1021", name: "Nestor Ramos", primary: "Sari-sari merchant", region: "Batangas", status: "Active", amount: "PHPC trustline ready", hash: "060f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Nestor Ramos", "Sari-sari merchant", "Batangas", "PHPC trustline ready"] },
    { id: "BKEY-SOR-7781", name: "Lorna Villanueva", primary: "Citizen wallet", region: "Sorsogon", status: "Recovery pending", amount: "Guardian 2/3", hash: "061f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Lorna Villanueva", "Citizen wallet", "Sorsogon", "Guardian 2/3"] },
    { id: "BKEY-ANT-6504", name: "Mika Store", primary: "Merchant till", region: "Antique", status: "Daily cap active", amount: "PHPC 8000 cap", hash: "062f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Mika Store", "Merchant till", "Antique", "PHPC 8000 cap"] }
  ],
  action: { submit: "Enroll smart wallet", field1: "Phone hash", field2: "Barangay", field3: "Daily cap PHPC", success: "Wallet guard enrollment staged with guardian threshold and trustline checklist." },
  standards: ["SEP-0010 account authentication", "SEP-0030 recovery pattern reference", "SEP-0041 token interface for wallet balances", "SEP-0045 smart account auth roadmap", "OpenZeppelin relayer-ready fee sponsorship"],
  zk: "Private eligibility proofs can later let a user receive targeted aid without exposing benefit category on a public ledger.",
  agentic: false
} as const;
