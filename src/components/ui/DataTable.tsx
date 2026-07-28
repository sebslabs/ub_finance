import React from "react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  header: string;
  accessorKey: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  caption?: string;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  caption,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] shadow-[var(--shadow-card)] bg-[var(--color-surface)]", className)}>
      <table className="w-full text-left border-collapse">
        {caption && (
          <caption className="p-4 text-sm font-medium text-[var(--color-muted)] bg-[var(--color-bg)] border-b border-[var(--color-border)] text-left">
            {caption}
          </caption>
        )}
        <thead className="bg-[var(--color-primary)] text-white text-sm font-semibold uppercase tracking-wider">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} scope="col" className={cn("py-4 px-6", col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)] text-sm font-medium text-[var(--color-text)]">
          {data.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-[var(--color-bg)] transition-colors">
              {columns.map((col, colIdx) => (
                <td key={colIdx} className={cn("py-4 px-6", col.className)}>
                  {typeof col.accessorKey === "function"
                    ? col.accessorKey(row)
                    : (row[col.accessorKey] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
