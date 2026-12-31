import { createQuoteDesk } from "@hushpot/infrastructure/private-bridge/quotes";

export const bridgeQuotes = createQuoteDesk(process.env.NEAR_INTENTS_API_KEY);
