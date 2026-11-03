// A row you tap to open. Shows a title and one short hint; the detail stays
// hidden until asked for, so a page shows only what the visitor wants.
export function Disclosure({ title, hint, children, open = false }: { title: string; hint?: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="disc" open={open}>
      <summary>
        <span className="disc-text">
          <span className="disc-title">{title}</span>
          {hint && <span className="disc-hint">{hint}</span>}
        </span>
        <svg className="ico disc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </summary>
      <div className="disc-body">{children}</div>
    </details>
  );
}
