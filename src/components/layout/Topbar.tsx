interface TopbarProps {
  today: Date
}

export function Topbar({ today }: TopbarProps) {
  return (
    <header className="flex min-h-[62px] items-center justify-between gap-4 border-b border-line px-10 max-[1000px]:px-6 max-[720px]:min-h-[50px] max-[720px]:px-[18px]">
      <span className="text-[10px] font-bold tracking-[0.1em] text-muted">WORKSPACE <span className="px-[7px] text-quiet" aria-hidden="true">/</span> OVERVIEW</span>
      <span className="text-xs text-muted max-[480px]:text-[10px]">
        {new Intl.DateTimeFormat('en', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }).format(today)}
      </span>
    </header>
  )
}
