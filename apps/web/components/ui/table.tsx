import type { TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
export function Table({ className = '', ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full caption-bottom text-sm ${className}`} {...props} />
    </div>
  );
}
export function TableHeader({
  className = '',
  ...props
}: TableHTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={`[&_tr]:border-b [&_tr]:border-border ${className}`} {...props} />;
}
export function TableBody({
  className = '',
  ...props
}: TableHTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={`[&_tr:last-child]:border-0 ${className}`} {...props} />;
}
export function TableFooter({
  className = '',
  ...props
}: TableHTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tfoot className={`border-t border-border bg-background font-medium ${className}`} {...props} />
  );
}
export function TableRow({ className = '', ...props }: TableHTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={`border-b border-border transition-colors hover:bg-background ${className}`}
      {...props}
    />
  );
}
export function TableHead({ className = '', ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={`h-12 px-4 text-left align-middle font-medium text-text-secondary [&:has([role=checkbox])]:pr-0 ${className}`}
      {...props}
    />
  );
}
export function TableCell({ className = '', ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={`p-4 align-middle text-text-primary [&:has([role=checkbox])]:pr-0 ${className}`}
      {...props}
    />
  );
}
export function TableCaption({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption className={`mt-4 text-sm text-text-secondary ${className}`} {...props} />;
}
