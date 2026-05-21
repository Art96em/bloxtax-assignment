import { useEffect, useMemo, useState } from "react";

import { exportToCsv, exportAllTransactionsByFilters } from "@/lib/utils";
import { type Methods, type Networks, type OrderType } from "@/types/table";
import { useTransactions } from "@/hooks/useTransactions";
import { TransactionsFilters } from "./TransactionsFilters";
import { TransactionsGrid } from "./TransactionsGrid";
import { TransactionsPagination } from "./TransactionsPagination";

const getInitialSearchParams = () => {
  if (typeof window === "undefined") {
    return {
      network: null as Networks | null,
      method: null as Methods | null,
      search: "",
      sortBy: "date",
      order: "desc" as OrderType,
      page: 1,
      limit: 20,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const network = params.get("network") as Networks | null;
  const method = params.get("method") as Methods | null;
  const search = params.get("senderAddress") || "";
  const sortBy = params.get("sortBy") || "date";
  const order = (params.get("order") || "desc") as OrderType;
  const page = Number(params.get("page") || 1);
  const limit = Number(params.get("limit") || 20);

  return {
    network,
    method,
    search,
    sortBy,
    order,
    page: Number.isNaN(page) ? 1 : page,
    limit: Number.isNaN(limit) ? 20 : limit,
  };
};

function TransactionsTable() {
  const initialSearchParams = getInitialSearchParams();

  const [network, setNetwork] = useState<Networks | null>(
    initialSearchParams.network,
  );
  const [method, setMethod] = useState<Methods | null>(
    initialSearchParams.method,
  );
  const [search, setSearch] = useState(initialSearchParams.search);
  const [sortBy, setSortBy] = useState(initialSearchParams.sortBy);
  const [order, setOrder] = useState<OrderType>(initialSearchParams.order);
  const [page, setPage] = useState(initialSearchParams.page);
  const [limit, setLimit] = useState(initialSearchParams.limit);

  const query = useMemo(() => {
    const params = new URLSearchParams();

    if (network) {
      params.set("network", network);
    }

    if (method) {
      params.set("method", method);
    }

    if (search) {
      params.set("senderAddress", search);
    }

    params.set("sortBy", sortBy);
    params.set("order", order);
    params.set("page", String(page));
    params.set("limit", String(limit));

    return params.toString();
  }, [network, method, search, sortBy, order, page, limit]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const params = new URLSearchParams();

    if (network) {
      params.set("network", network);
    }

    if (method) {
      params.set("method", method);
    }

    if (search) {
      params.set("senderAddress", search);
    }

    params.set("sortBy", sortBy);
    params.set("order", order);
    params.set("page", String(page));
    params.set("limit", String(limit));

    const searchString = params.toString();
    const nextUrl = searchString
      ? `${window.location.pathname}?${searchString}`
      : window.location.pathname;

    if (window.location.search !== `?${searchString}`) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [network, method, search, sortBy, order, page, limit]);

  const { data: transactionsData, isLoading, error } = useTransactions(query);
  const [savedTotalPages, setSavedTotalPages] = useState(1);

  const totalPages =
    transactionsData?.pagination?.totalPages ?? savedTotalPages;
  const isExportDisabled =
    !transactionsData?.data || transactionsData.data.length === 0;

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setOrder((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortBy(field);
    setOrder("desc");
  };

  useEffect(() => {
    if (transactionsData?.pagination?.totalPages != null) {
      setSavedTotalPages(transactionsData.pagination.totalPages);
    }
  }, [transactionsData?.pagination?.totalPages]);

  return (
    <div className="h-screen bg-zinc-950 text-white p-6 overflow-hidden w-full">
      <div className="mx-auto max-w-7xl h-full flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold">Transactions</h1>
        </div>

        <TransactionsFilters
          method={method}
          network={network}
          search={search}
          isExportDisabled={isExportDisabled}
          onMethodChange={(newMethod) => {
            setMethod(newMethod);
            setPage(1);
          }}
          onNetworkChange={(newNetwork) => {
            setNetwork(newNetwork);
            setPage(1);
          }}
          onSearchChange={(newSearch) => {
            setSearch(newSearch);
            setPage(1);
          }}
          onReset={() => {
            setSearch("");
            setNetwork(null);
            setMethod(null);
            setSortBy("date");
            setOrder("desc");
            setPage(1);
            setLimit(20);
          }}
          onExport={() => {
            if (transactionsData?.data) {
              exportToCsv(transactionsData.data);
            }
          }}
          onFullExport={() => {
            if (transactionsData?.data) {
              exportAllTransactionsByFilters(query);
            }
          }}
        />

        <TransactionsGrid
          transactions={transactionsData?.data}
          isLoading={isLoading}
          error={error}
          sortBy={sortBy}
          order={order}
          onSort={handleSort}
        />

        <TransactionsPagination
          page={page}
          totalPages={totalPages}
          limit={limit}
          onPageChange={(newPage) => setPage(newPage)}
          onLimitChange={(newLimit) => {
            setLimit(newLimit);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
}

export default TransactionsTable;
