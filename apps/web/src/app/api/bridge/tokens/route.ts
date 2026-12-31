import { connection } from "next/server";
import { bridgeQuotes } from "@/composition/bridge-quotes";

export async function GET() {
  await connection();
  return bridgeQuotes.tokens();
}
