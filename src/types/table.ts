export const METHODS = [
  "bridge",
  "deposit",
  "donate",
  "fee",
  "gift",
  "income",
  "income_future",
  "income_lending",
  "lost_future",
  "poolin",
  "poolout",
  "staking",
  "trade",
  "transfer",
  "withdrawal",
] as const;

export type Methods = (typeof METHODS)[number];

export const NETWORKS = [
  "algorand",
  "arbitrum-one",
  "avalanche",
  "binance-smart-chain",
  "cosmos",
  "ethereum",
  "polygon-pos",
  "solana",
  "tron",
] as const;

export type Networks = (typeof NETWORKS)[number];

export type Transaction = {
  id: number;
  method: Methods;
  buyAmount: number | null;
  buyCurrency: string | null;
  sellAmount: number | null;
  sellCurrency: string | null;
  feeAmount: number | null;
  feeCurrency: string | null;
  date: string;
  txHash: string | null;
  network: Networks | null;
  senderAddress: string | null;
  receiverAddress: string | null;
};

export type OrderType = "asc" | "desc";
