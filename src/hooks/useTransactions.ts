import { getTransactions } from "@/api/transactions";
import { useQuery } from "@tanstack/react-query";

export function useTransactions(query: string) {
  return useQuery({
    queryKey: ["transactions", query],
    queryFn: () => getTransactions(query),
  });
}
