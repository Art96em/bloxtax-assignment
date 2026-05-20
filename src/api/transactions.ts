import type { Transaction } from "@/types/table";
import { api } from "./client";

export type TransactionsResponse = {
  data: Transaction[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  filters: {
    network: string;
    method: string;
    senderAddress: string;
    receiverAddress: string;
    txHash: string;
    buyCurrency: string;
    sellCurrency: string;
    dateFrom: string;
    dateTo: string;
  };
  sorting: {
    sortBy: string;
    order: "asc" | "desc";
  };
};

export const getTransactions = (query: string) => {
  return api<TransactionsResponse>(`/api/transactions?${query}`);
};
