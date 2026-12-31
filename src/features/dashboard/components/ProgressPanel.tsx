import { formatDate, getLocalDateValue } from '../../internship/utils/time'

interface ProgressPanelProps {
  totalRendered: number
  requiredHours: number
  remainingHours: number
  completion: number
  projectedDate: Date | null
  goalSet: boolean
}

export function ProgressPanel({
  totalRendered,
  requiredHours,
  remainingHours,
  completion,
  projectedDate,
  goalSet,
}: ProgressPanelProps) {
  const projectedLabel = !goalSet
    ? 'Set required hours'
    : remainingHours === 0
      ? 'Requirement complete'
      : projectedDate
        ? formatDate(getLocalDateValue(projectedDate))
        : 'Set workdays'

  return (
    <section
      className="grid grid-cols-[minmax(0,1fr)_260px] gap-7 border border-ink bg-paper p-[26px_28px] max-[720px]:grid-cols-1 max-[720px]:gap-5 max-[720px]:p-5"
      aria-labelledby="progress-heading"
    >
      <div className="progress-main">
        <div className="block text-[10px] font-bold tracking-[0.1em] text-muted">TOTAL RENDERED</div>
        <div className="my-[9px] mb-[19px] flex items-baseline gap-2.5 text-ink tabular-nums">
          <span className="text-[clamp(34px,5vw,48px)] font-semibold leading-none tracking-[-0.06em]">{totalRendered.toFixed(2)}</span>
          <span className="text-base text-muted">/</span>
          <span className="text-base text-muted">{requiredHours.toFixed(2)} h</span>
        </div>
        <div
          className="h-[9px] overflow-hidden bg-wash"
          role="progressbar"
          aria-label="Internship hours completed"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(completion)}
        >
          <span className="block h-full bg-ink transition-[width] duration-200 ease-out" style={{ width: `${completion}%` }} />
        </div>
        <div className="mt-2.5 flex justify-between gap-4 text-[11px] text-muted tabular-nums">
          <span className="font-semibold text-ink" id="progress-heading">
            {goalSet ? `${completion.toFixed(0)}% complete` : 'Set required hours'}
          </span>
          <span>{remainingHours.toFixed(2)} hours remaining</span>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-[9px] border-l border-line pl-[26px] max-[720px]:border-l-0 max-[720px]:border-t max-[720px]:pt-[15px] max-[720px]:pl-0">
        <span className="text-[10px] font-bold tracking-[0.1em] text-muted">PROJECTED COMPLETION</span>
        <strong className="text-xl font-semibold tracking-[-0.03em] text-ink">{projectedLabel}</strong>
        <span className="text-[11px] leading-[1.5] text-muted">Weekday estimate; holidays are not included yet.</span>
      </div>
    </section>
  )
}
