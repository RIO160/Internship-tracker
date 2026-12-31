interface MetricsGridProps {
  remainingHours: number
  requiredHours: number
  renderedDays: number
  expectedDailyHours: number
  allowOvertime: boolean
}

export function MetricsGrid({
  remainingHours,
  requiredHours,
  renderedDays,
  expectedDailyHours,
  allowOvertime,
}: MetricsGridProps) {
  return (
    <section className="my-[14px] mb-6 grid grid-cols-3 gap-3 max-[480px]:grid-cols-1 max-[480px]:gap-2" aria-label="Internship summary">
      <article className="min-h-[116px] border border-line bg-paper p-[18px_20px] max-[480px]:min-h-[95px]">
        <span className="text-[10px] font-bold tracking-[0.1em] text-muted">HOURS REMAINING</span>
        <strong className="mb-1 mt-[15px] block text-[25px] font-semibold tracking-[-0.04em] text-ink tabular-nums">
          {remainingHours.toFixed(2)} <small className="text-[13px] font-medium tracking-normal text-muted">h</small>
        </strong>
        <span className="text-[11px] text-muted">of {requiredHours.toFixed(2)} required</span>
      </article>
      <article className="min-h-[116px] border border-line bg-paper p-[18px_20px] max-[480px]:min-h-[95px]">
        <span className="text-[10px] font-bold tracking-[0.1em] text-muted">DAYS RENDERED</span>
        <strong className="mb-1 mt-[15px] block text-[25px] font-semibold tracking-[-0.04em] text-ink tabular-nums">
          {renderedDays.toString().padStart(2, '0')}
        </strong>
        <span className="text-[11px] text-muted">days with counted hours</span>
      </article>
      <article className="min-h-[116px] border border-line bg-paper p-[18px_20px] max-[480px]:min-h-[95px]">
        <span className="text-[10px] font-bold tracking-[0.1em] text-muted">DAILY TARGET</span>
        <strong className="mb-1 mt-[15px] block text-[25px] font-semibold tracking-[-0.04em] text-ink tabular-nums">
          {expectedDailyHours.toFixed(2)} <small className="text-[13px] font-medium tracking-normal text-muted">h</small>
        </strong>
        <span className="text-[11px] text-muted">{allowOvertime ? 'Overtime allowed' : 'Daily cap enabled'}</span>
      </article>
    </section>
  )
}
