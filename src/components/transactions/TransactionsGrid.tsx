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
      <div className="h-full overflow-x-auto">
        <table className="w-full min-w-full table-auto text-sm sm:text-base">
          <thead className="sticky top-0 z-10 bg-zinc-900">
            <tr className="text-left border-b border-zinc-800">
              <th className="hidden sm:table-cell px-4 py-4">ID</th>

              <th
                className="px-4 py-4 cursor-pointer"
                onClick={() => onSort("date")}
              >
                Date {sortBy === "date" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th className="px-4 py-4">Method</th>

              <th className="hidden sm:table-cell px-4 py-4">Network</th>

              <th
                className="px-4 py-4 cursor-pointer"
                onClick={() => onSort("buyAmount")}
              >
                Buy Amount{" "}
                {sortBy === "buyAmount" ? (order === "asc" ? "↑" : "↓") : ""}
              </th>

              <th className="hidden md:table-cell px-4 py-4">Sell Amount</th>

              <th className="px-4 py-4">Sender</th>

              <th className="hidden lg:table-cell px-4 py-4">Receiver</th>

              <th className="hidden lg:table-cell px-4 py-4">Tx Hash</th>
            </tr>
          </thead>

          <tbody className="h-full overflow-auto">
            {isLoading ? (
              <tr>
                <td colSpan={9} className="text-center py-12 text-zinc-400">
                  Loading...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={9} className="text-center py-12 text-zinc-400">
                  Error fetching transactions
                </td>
              </tr>
            ) : transactions && transactions.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-12 text-zinc-400">
                  No transactions found
                </td>
              </tr>
            ) : (
              transactions?.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
