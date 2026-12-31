export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen flex-col border-r border-line bg-paper px-[18px] pb-5 pt-7 max-[720px]:static max-[720px]:h-auto max-[720px]:border-r-0 max-[720px]:border-b max-[720px]:pb-0 max-[720px]:pt-[14px]">
      <a className="mb-12 flex items-center gap-[11px] text-ink no-underline max-[720px]:mb-3" href="#overview" aria-label="Internship Tracker home">
        <span className="grid size-9 place-items-center bg-ink text-xs font-bold tracking-[-0.04em] text-paper" aria-hidden="true">IT</span>
        <span className="text-sm font-semibold leading-[1.15]">Internship<br />Tracker</span>
      </a>

      <div className="mb-3 ml-2.5 text-[10px] font-bold tracking-[0.1em] text-quiet max-[720px]:hidden">WORKSPACE</div>
      <nav className="grid gap-1 max-[720px]:flex max-[720px]:gap-0.5 max-[720px]:overflow-x-auto" aria-label="Main navigation">
        <a className="flex min-h-10 items-center gap-[11px] bg-wash px-2.5 text-[13px] text-ink no-underline transition-colors hover:bg-wash hover:text-ink max-[720px]:min-h-[42px] max-[720px]:shrink-0 max-[720px]:px-2.5 max-[720px]:text-[11px]" href="#overview">
          <span className="size-[7px] border border-current bg-current" aria-hidden="true" />
          Overview
        </a>
        <a className="flex min-h-10 items-center gap-[11px] px-2.5 text-[13px] text-muted no-underline transition-colors hover:bg-wash hover:text-ink max-[720px]:min-h-[42px] max-[720px]:shrink-0 max-[720px]:px-2.5 max-[720px]:text-[11px]" href="#daily-log">
          <span className="size-[7px] border border-current" aria-hidden="true" />
          Daily log
        </a>
        <a className="flex min-h-10 items-center gap-[11px] px-2.5 text-[13px] text-muted no-underline transition-colors hover:bg-wash hover:text-ink max-[720px]:min-h-[42px] max-[720px]:shrink-0 max-[720px]:px-2.5 max-[720px]:text-[11px]" href="#history">
          <span className="size-[7px] border border-current" aria-hidden="true" />
          Log history
        </a>
        <a className="flex min-h-10 items-center gap-[11px] px-2.5 text-[13px] text-muted no-underline transition-colors hover:bg-wash hover:text-ink max-[720px]:min-h-[42px] max-[720px]:shrink-0 max-[720px]:px-2.5 max-[720px]:text-[11px]" href="#schedule">
          <span className="size-[7px] border border-current" aria-hidden="true" />
          Schedule & goal
        </a>
      </nav>

      <div className="mt-auto border border-line p-[15px_12px] max-[720px]:hidden">
        <span className="text-[10px] font-bold tracking-[0.1em] text-ink">LOCAL PREVIEW</span>
        <p className="mt-2 text-[11px] leading-[1.5] text-muted">Logs are temporary and stay in this browser session only.</p>
      </div>
    </aside>
  )
}
