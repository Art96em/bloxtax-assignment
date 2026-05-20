import type { Transaction } from "@/types/table";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatKey(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .split(/(?=[A-Z])/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatNumber(value: number | null, currency?: string | null) {
  if (value === null) return "-";
  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency ? `${formatted} ${currency}` : formatted;
}

export const exportToCsv = (rows: Transaction[]) => {
  const headers = [
    "ID",
    "Date",
    "Method",
    "Network",
    "Buy Amount",
    "Sell Amount",
    "Sender",
    "Receiver",
    "Tx Hash",
  ];

  const csvRows = rows.map((trx) => [
    trx.id,
    trx.date,
    trx.method,
    trx.network,
    `${trx.buyAmount} ${trx.buyCurrency}`,
    `${trx.sellAmount} ${trx.sellCurrency}`,
    trx.senderAddress,
    trx.receiverAddress,
    trx.txHash,
  ]);

  const csvContent = [
    headers.join(","),
    ...csvRows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    ),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "transactions.csv";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
