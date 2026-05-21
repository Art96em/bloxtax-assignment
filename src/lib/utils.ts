import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Transaction } from "@/types/table";
import { getTransactions } from "@/api/transactions";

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

export const exportToCsv = async (rows: Transaction[]) => {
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

  const filename = "transactions.csv";

  if (typeof window !== "undefined" && "showSaveFilePicker" in window) {
    try {
      const pickerOptions = {
        suggestedName: filename,
        types: [
          {
            description: "CSV File",
            accept: { "text/csv": [".csv"] },
          },
        ],
      } as const;

      const handle = await (window as any).showSaveFilePicker(pickerOptions);
      const writable = await handle.createWritable();
      await writable.write(csvContent);
      await writable.close();
      return;
    } catch (error) {
      const isAbortError =
        error instanceof DOMException && error.name === "AbortError";
      if (isAbortError) {
        return;
      }
      // fallback to download if the picker is not available or another unexpected error occurs
    }
  }

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export async function exportAllTransactionsByFilters(query: string) {
  const params = new URLSearchParams(query.replace(/^\?/, ""));
  params.delete("page");
  params.delete("limit");

  const newQuery = new URLSearchParams(params);

  const response = await getTransactions(newQuery.toString());

  const allTransactions: Transaction[] = [...response.data];

  await exportToCsv(allTransactions);
}
