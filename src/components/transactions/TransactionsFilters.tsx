import { useEffect, useState, type ChangeEvent } from "react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { formatKey } from "@/lib/utils";
import { METHODS, NETWORKS, type Methods, type Networks } from "@/types/table";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

interface TransactionsFiltersProps {
  method: Methods | null;
  network: Networks | null;
  search: string;
  isExportDisabled: boolean;
  onMethodChange: (method: Methods | null) => void;
  onNetworkChange: (network: Networks | null) => void;
  onSearchChange: (search: string) => void;
  onReset: () => void;
  onExport: () => void;
  onFullExport: () => void;
}

export function TransactionsFilters({
  method,
  network,
  search,
  isExportDisabled,
  onMethodChange,
  onNetworkChange,
  onSearchChange,
  onReset,
  onExport,
  onFullExport,
}: TransactionsFiltersProps) {
  const [exportValue, setExportValue] = useState("");
  const [internalSearch, setInternalSearch] = useState(search);

  const debouncedOnSearchChange = useDebouncedCallback((nextSearch: string) => {
    onSearchChange(nextSearch);
  }, 500);

  useEffect(() => {
    setInternalSearch(search);
  }, [search]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextSearch = event.target.value;
    setInternalSearch(nextSearch);
    debouncedOnSearchChange(nextSearch);
  };

  const handleExportChange = (value: string | null) => {
    if (value === "csv-current") {
      onExport();
    }

    if (value === "csv-all") {
      onFullExport();
    }

    setExportValue("");
  };

  return (
    <form
      className="flex flex-col gap-3 mb-4 justify-center sm:flex-row sm:flex-wrap sm:items-end"
      onSubmit={(event) => {
        event.preventDefault();
      }}
      onReset={(event) => {
        event.preventDefault();
        onReset();
      }}
    >
      <Input
        value={internalSearch}
        onChange={handleSearchChange}
        placeholder="Search sender address..."
        className="w-full sm:w-65 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-zinc-600"
      />

      <Select
        name="method"
        defaultValue=""
        value={method}
        onValueChange={(newValue) =>
          onMethodChange(newValue ? (newValue as Methods) : null)
        }
      >
        <SelectTrigger className="w-full sm:w-25" id="method">
          <SelectValue placeholder="Method" />
        </SelectTrigger>
        <SelectContent align="start">
          <SelectItem value="">All methods</SelectItem>
          {METHODS.map((methodItem) => (
            <SelectItem key={methodItem} value={methodItem}>
              {formatKey(methodItem)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        name="network"
        defaultValue=""
        value={network}
        onValueChange={(newValue) =>
          onNetworkChange(newValue ? (newValue as Networks) : null)
        }
      >
        <SelectTrigger className="w-full sm:w-25" id="network">
          <SelectValue placeholder="Network" />
        </SelectTrigger>
        <SelectContent align="start">
          <SelectItem value="">Any network</SelectItem>
          {NETWORKS.map((networkItem) => (
            <SelectItem key={networkItem} value={networkItem}>
              {formatKey(networkItem)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex flex-nowrap gap-2 items-center w-full md:w-auto min-w-0">
        <Button
          type="submit"
          className="w-full shrink sm:w-1/3 md:w-auto bg-white text-black rounded-xl font-medium hover:opacity-90 transition"
        >
          Submit
        </Button>

        <Button
          type="reset"
          className="w-full shrink sm:w-1/3 md:w-auto bg-white text-black rounded-xl font-medium hover:opacity-90 transition"
        >
          Reset filters
        </Button>

        <Select
          name="export"
          defaultValue=""
          value={exportValue}
          onValueChange={handleExportChange}
          disabled={isExportDisabled}
        >
          <SelectTrigger
            className="w-full shrink relative justify-center pr-6 sm:w-1/3 md:w-auto bg-emerald-400 text-black rounded-xl font-medium hover:bg-emerald-400 transition [&_svg]:absolute [&_svg]:right-3"
            id="export"
            size="default"
          >
            <SelectValue
              className="flex justify-center align-center"
              placeholder="Export..."
            />
          </SelectTrigger>
          <SelectContent align="center" side="bottom">
            <SelectItem value="csv-current" className="text-foreground">
              current page
            </SelectItem>
            <SelectItem value="csv-all" className="text-foreground">
              all pages
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </form>
  );
}
