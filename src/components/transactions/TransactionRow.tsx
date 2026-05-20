import { formatNumber } from "@/lib/utils";
import { type Transaction } from "@/types/table";

interface TransactionRowProps {
  transaction: Transaction;
}

export function TransactionRow({ transaction }: TransactionRowProps) {
  return (
    <tr className="border-b border-zinc-900 hover:bg-zinc-900/40 transition">
      <td className="hidden sm:table-cell px-4 py-4">{transaction.id}</td>

      <td className="px-4 py-4 whitespace-normal wrap-break-word">
        {new Date(transaction.date).toLocaleString()}
      </td>

      <td className="px-4 py-4">
        <span className="bg-zinc-800 px-2 py-1 rounded-lg text-sm">
          {transaction.method}
        </span>
      </td>

      <td className="hidden sm:table-cell px-4 py-4">{transaction.network}</td>

      <td className="px-4 py-4 whitespace-normal wrap-break-word">
        {formatNumber(transaction.buyAmount, transaction.buyCurrency)}
      </td>

      <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap">
        {formatNumber(transaction.sellAmount, transaction.sellCurrency)}
      </td>

      <td className="px-4 py-4 max-w-45 truncate">
        {transaction.senderAddress}
      </td>

      <td className="hidden lg:table-cell px-4 py-4 max-w-45 truncate">
        {transaction.receiverAddress}
      </td>

      <td className="hidden lg:table-cell px-4 py-4 max-w-45 truncate text-zinc-400">
        {transaction.txHash}
      </td>
    </tr>
  );
}
