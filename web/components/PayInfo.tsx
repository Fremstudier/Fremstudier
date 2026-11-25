import { PAY_ALL, PAY_SOURCE, PAY_YEAR, fmtPay, fmtPayRange, type Pay } from "@/lib/salary";

// What people in the job earn: the middle value, the middle half, and what the figure is.
export function PayInfo({ rows, spread = false }: { rows: Pay[]; spread?: boolean }) {
  return (
    <>
      <dl className="mini-facts pay">
        {rows.map((r) => (
          <div key={r.code}>
            <dt>{r.name}</dt>
            <dd>{fmtPay(r.median)}{spread && <span className="pay-range">Halvparten tjener {fmtPayRange(r.low, r.high)}</span>}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">Månedslønn før skatt i {PAY_YEAR}. Halvparten tjener mer enn tallet og halvparten mindre. For alle yrker samlet er det {fmtPay(PAY_ALL)}.</p>
      <p className="small muted">Tallene gjelder ansatte i alle aldre, regnet om til heltid og uten overtid. Nyutdannede tjener ofte mindre, og selvstendige er ikke med. Navnene er SSBs yrkesgrupper, som kan være bredere enn yrket. Kilde: <a href={PAY_SOURCE.url} target="_blank" rel="noopener">{PAY_SOURCE.label}</a>.</p>
    </>
  );
}
