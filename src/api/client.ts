// import type { Transaction } from "@/types/table";

// type ApiResponse = {
//   data: Transaction[];
//   pagination: {
//     total: number;
//     page: number;
//     limit: number;
//     totalPages: number;
//   };
// };

// export const fetchTransactions = async (query: string) => {
//   const response = await fetch(`/api/test?${query}`, { method: "GET" });

//   const json: ApiResponse = await response.json();
//   return json;
// };

export async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}
