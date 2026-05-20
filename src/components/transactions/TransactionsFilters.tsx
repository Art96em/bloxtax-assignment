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
import {
  METHODS,
  NETWORKS,
  type Methods,
  type Networks,
} from "@/types/table";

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
};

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
}: TransactionsFiltersProps) {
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
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search sender address..."
        className="w-full sm:w-[260px] bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-zinc-600"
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

      <Button
        type="submit"
        className="w-full sm:w-auto bg-white text-black rounded-xl px-4 py-3 font-medium hover:opacity-90 transition"
      >
        Submit
      </Button>

      <Button
        type="reset"
        className="w-full sm:w-auto bg-white text-black rounded-xl px-4 py-3 font-medium hover:opacity-90 transition"
      >
        Reset filters
      </Button>

      <Button
        type="button"
        onClick={onExport}
        disabled={isExportDisabled}
        className="w-full sm:w-auto bg-green-500 text-black rounded-xl px-4 py-3 font-medium hover:opacity-90 transition"
      >
        Download CSV
      </Button>
    </form>
  );
}
