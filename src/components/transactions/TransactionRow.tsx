import { formatNumber } from "@/lib/utils";
import { type Transaction } from "@/types/table";

interface TransactionRowProps {
  transaction: Transaction;
}

export function TransactionRow({ transaction }: TransactionRowProps) {
  return (
    <tr className="border-b border-zinc-900 hover:bg-zinc-900/40 transition">
      <td className="hidden md:table-cell p-4">{transaction.id}</td>

      <td className="p-4 whitespace-normal wrap-break-word">
        {new Date(transaction.date).toLocaleString()}
      </td>

      <td className="p-4">
        <span className="bg-zinc-800 px-2 py-1 rounded-lg text-sm">
          {transaction.method}
        </span>
      </td>

      <td className="hidden sm:table-cell p-4">
        {transaction.network || "-"}
      </td>

      <td className="p-4 whitespace-normal wrap-break-word md:hidden">
        <div className="flex flex-col gap-1 text-left text-sm">
          <div className="flex items-center gap-2 text-emerald-300 max-w-30 truncate">
            <span className="text-sm">▲</span>
            <span className="font-medium">
              <span className="sr-only">Buy:</span>
              {formatNumber(transaction.buyAmount, transaction.buyCurrency)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-rose-300 max-w-30 truncate">
            <span className="text-sm">▼</span>
            <span className="font-medium">
              <span className="sr-only">Sell:</span>
              {formatNumber(transaction.sellAmount, transaction.sellCurrency)}
            </span>
          </div>
        </div>
      </td>

      <td className="hidden md:table-cell p-4 max-w-45 truncate">
        {formatNumber(transaction.buyAmount, transaction.buyCurrency)}
      </td>

      <td className="hidden md:table-cell p-4 max-w-45 truncate">
        {formatNumber(transaction.sellAmount, transaction.sellCurrency)}
      </td>

      <td className="p-4 max-w-30 truncate">
        {transaction.senderAddress || "-"}
      </td>

      <td className="hidden lg:table-cell p-4 max-w-30 truncate">
        {transaction.receiverAddress || "-"}
      </td>

      <td className="hidden lg:table-cell p-4 max-w-30 truncate text-zinc-400">
        {transaction.txHash || "-"}
      </td>
    </tr>
  );
}
