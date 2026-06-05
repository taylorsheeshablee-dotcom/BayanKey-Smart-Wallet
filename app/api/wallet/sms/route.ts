import { NextResponse } from "next/server";
import { parseSmsCommand } from "@/wallet-ops/sms-command";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const command = parseSmsCommand(String(body.message || "HELP"));
  return NextResponse.json({
    status: command.type,
    command,
    nextContractMethod: command.type === "send" ? "queue_sms_payment" : command.type === "trust" ? "mark_trustline_ready" : "read_wallet_profile",
  });
}
