import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface TransactionsPaginationProps {
  page: number;
  totalPages: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function TransactionsPagination({
  page,
  totalPages,
  limit,
  onPageChange,
  onLimitChange,
}: TransactionsPaginationProps) {

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex justify-between items-center gap-2">
        <div className="text-zinc-400 text-sm">
          {totalPages ? `Page ${page} of ${totalPages}` : ""}
        </div>
        <Select
          name="limit"
          defaultValue="20"
          value={limit.toString()}
          onValueChange={(newValue) => onLimitChange(Number(newValue))}
        >
          <SelectTrigger className="w-25" id="limit">
            <SelectValue placeholder="Limit" />
          </SelectTrigger>
          <SelectContent align="start" side="inline-end">
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-between items-center gap-2">
        <Button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="px-4 py-2 rounded-xl border border-zinc-800 disabled:opacity-50"
        >
          Previous
        </Button>

        <Button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="px-4 py-2 rounded-xl border border-zinc-800 disabled:opacity-50"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
