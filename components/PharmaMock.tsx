// A coded concept screen for the pharma pricing case study. Dummy data only.

const kpis = [
  { value: "7", label: "Markets tracked" },
  { value: "4", label: "Reimbursed" },
  { value: "2", label: "Decisions due in 30 days" },
  { value: "3", label: "Price changes this quarter" },
];

type Status = "Reimbursed" | "HTA review" | "Negotiating" | "Not submitted";

const rows: {
  country: string;
  list: string;
  netGap: number | null; // % below list, where known
  refs: number;
  status: Status;
  next: string;
  updated: string;
}[] = [
  { country: "Germany", list: "€1,240", netGap: 18, refs: 6, status: "Reimbursed", next: "Price review · Mar", updated: "02 Dec" },
  { country: "France", list: "€1,105", netGap: 22, refs: 5, status: "HTA review", next: "HTA opinion · 12 Jan", updated: "28 Nov" },
  { country: "Italy", list: "€1,090", netGap: null, refs: 2, status: "Negotiating", next: "Agency mtg · 20 Jan", updated: "25 Nov" },
  { country: "Spain", list: "€1,050", netGap: 15, refs: 3, status: "Reimbursed", next: "—", updated: "19 Nov" },
  { country: "UK", list: "£980", netGap: 25, refs: 1, status: "Reimbursed", next: "—", updated: "14 Nov" },
  { country: "Japan", list: "¥168,000", netGap: null, refs: 0, status: "Reimbursed", next: "Biennial revision · Apr", updated: "01 Nov" },
  { country: "Canada", list: "C$1,520", netGap: null, refs: 1, status: "Not submitted", next: "Dossier · Feb", updated: "30 Oct" },
];

const statusStyle: Record<Status, { dot: string; icon: string }> = {
  Reimbursed: { dot: "bg-emerald-400", icon: "✓" },
  "HTA review": { dot: "bg-sky-400", icon: "◷" },
  Negotiating: { dot: "bg-amber-400", icon: "⇄" },
  "Not submitted": { dot: "bg-zinc-500", icon: "○" },
};

const alerts = [
  { tag: "Due soon", text: "France: HTA opinion due 12 Jan. Prepare the response pack.", owner: "Access lead" },
  { tag: "Impact", text: "A price cut in Spain is referenced by 3 markets. Check before approving.", owner: "Pricing analyst" },
  { tag: "Stale data", text: "Canada price not updated in 30+ days.", owner: "Country lead" },
];

export default function PharmaMock({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="rounded-xl border border-line bg-[#0f1013] p-4 text-[13px] text-fg sm:p-5"
      role="img"
      aria-label="Concept dashboard: list price, net price gap, reference-pricing links and reimbursement status for seven countries, with dummy data"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Price &amp; Access Tracker</p>
          <p className="mt-1 text-base font-semibold">Product A · 100 mg · Oncology</p>
        </div>
        <span className="rounded-full border border-dashed border-line px-2.5 py-1 font-mono text-[10px] text-dim">
          Dummy data
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-line bg-card px-3 py-2.5">
            <p className="text-xl font-semibold">{k.value}</p>
            <p className="text-[11px] text-muted">{k.label}</p>
          </div>
        ))}
      </div>

      <div className={`mt-4 grid gap-4 ${compact ? "" : "lg:grid-cols-[1.7fr_1fr]"}`}>
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Price and access status by country</caption>
            <thead className="bg-card text-[11px] text-muted">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">Country</th>
                <th scope="col" className="px-3 py-2 font-medium">List price</th>
                <th scope="col" className="px-3 py-2 font-medium">Net vs list</th>
                <th scope="col" className="px-3 py-2 font-medium">Referenced by</th>
                <th scope="col" className="px-3 py-2 font-medium">Status</th>
                <th scope="col" className="px-3 py-2 font-medium">Next</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.country} className="border-t border-line">
                  <th scope="row" className="px-3 py-2 font-medium">{r.country}</th>
                  <td className="px-3 py-2">
                    {r.list}
                    <span className="block text-[10px] text-dim">upd. {r.updated}</span>
                  </td>
                  <td className="px-3 py-2">
                    {r.netGap === null ? (
                      <span className="text-dim">Not known</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-14 overflow-hidden rounded-full bg-line">
                          <span className="block h-full bg-accent" style={{ width: `${r.netGap * 3}%` }} />
                        </span>
                        −{r.netGap}%
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2">{r.refs === 0 ? "—" : `${r.refs} ${r.refs === 1 ? "market" : "markets"}`}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span className={`size-1.5 rounded-full ${statusStyle[r.status].dot}`} aria-hidden />
                      <span aria-hidden className="text-muted">{statusStyle[r.status].icon}</span>
                      {r.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-muted">{r.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!compact && (
          <div className="rounded-lg border border-line p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Needs action</p>
            <ul className="mt-2 space-y-2">
              {alerts.map((a) => (
                <li key={a.text} className="rounded-md bg-card p-2.5">
                  <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent">{a.tag}</span>
                  <p className="mt-1.5 leading-snug">{a.text}</p>
                  <p className="mt-1 text-[11px] text-dim">Owner: {a.owner}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
