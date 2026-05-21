import { type OrderType, type Transaction } from "@/types/table";
import { TransactionRow } from "./TransactionRow";

interface TransactionsGridProps {
  transactions?: Transaction[];
  isLoading: boolean;
  error: unknown;
  sortBy: string;
  order: OrderType;
  onSort: (field: string) => void;
}

export function TransactionsGrid({
  transactions,
  isLoading,
  error,
  sortBy,
  order,
  onSort,
}: TransactionsGridProps) {
  return (
    <div className="flex-1 overflow-hidden border border-zinc-800 rounded-2xl">
      <div className="relative w-full min-w-full table-scrollbar h-full overflow-x-auto">
        <table className="w-full min-w-full table-fixed text-sm sm:text-base">
          <thead className="sticky top-0 z-10 bg-zinc-900">
            <tr className="text-left border-b border-zinc-800">
              <th className="hidden md:table-cell p-4 text-center">ID</th>

              <th
                className="p-4 cursor-pointer text-center"
                onClick={() => onSort("date")}
              >
                Date {sortBy === "date" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th
                className="p-4 cursor-pointer text-center"
                onClick={() => onSort("method")}
              >
                Method{" "}
                {sortBy === "method" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th
                className="hidden cursor-pointer sm:table-cell p-4 text-center"
                onClick={() => onSort("network")}
              >
                Network{" "}
                {sortBy === "network" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th className="p-4 text-center md:hidden">Amounts</th>

              <th
                className="hidden md:table-cell p-4 cursor-pointer text-center"
                onClick={() => onSort("buyAmount")}
              >
                Buy Amount{" "}
                {sortBy === "buyAmount" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th
                className="hidden md:table-cell p-4 cursor-pointer text-center"
                onClick={() => onSort("sellAmount")}
              >
                Sell Amount{" "}
                {sortBy === "sellAmount" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th className="p-4 text-center">Sender</th>

              <th className="hidden lg:table-cell p-4 text-center">Receiver</th>

              <th className="hidden lg:table-cell p-4 text-center">Tx Hash</th>
            </tr>
          </thead>

          <tbody className="h-full overflow-auto">
            {transactions?.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))}
          </tbody>
        </table>

        {(isLoading || error || transactions?.length === 0) && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/95">
            <span className="text-zinc-400 text-lg">
              {isLoading
                ? "Loading..."
                : error
                  ? "Error fetching transactions"
                  : "No transactions found"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
