export type DetailRow = {
  label: string;
  value: string | null;
  /** Optional rows are hidden when empty; required rows show a graceful pending state. */
  optional?: boolean;
};

export function EventDetails({ rows }: { rows: DetailRow[] }) {
  const visible = rows.filter((r) => r.value || !r.optional);
  return (
    <dl className="mt-6 divide-y divide-line border-y border-line">
      {visible.map((row) => (
        <div key={row.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <dt className="text-[0.6875rem] font-medium tracking-[0.24em] text-muted uppercase">{row.label}</dt>
          <dd className={row.value ? "display text-xl text-ivory sm:text-right" : "text-sm italic text-rose sm:text-right"}>
            {row.value ?? "Details will be shared soon"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
