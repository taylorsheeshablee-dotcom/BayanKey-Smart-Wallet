export type SmsCommand =
  | { type: "send"; amount: string; destination: string }
  | { type: "balance" }
  | { type: "trust"; asset: string }
  | { type: "help"; raw: string };

export function parseSmsCommand(raw: string): SmsCommand {
  const parts = raw.trim().split(/\s+/);
  const command = parts[0]?.toUpperCase();
  if (command === "SEND" && parts.length >= 3) return { type: "send", amount: parts[1], destination: parts[2] };
  if (command === "BAL") return { type: "balance" };
  if (command === "TRUST" && parts[1]) return { type: "trust", asset: parts[1].toUpperCase() };
  return { type: "help", raw };
}
