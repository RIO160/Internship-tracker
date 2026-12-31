import { WEEKDAYS } from '../constants'

interface ProgramSetupCardProps {
  requiredHours: number
  expectedDailyHours: number
  allowOvertime: boolean
  workDays: number[]
  onRequiredHoursChange: (value: number) => void
  onExpectedDailyHoursChange: (value: number) => void
  onOvertimeChange: (value: boolean) => void
  onWorkDayToggle: (day: number) => void
}

export function ProgramSetupCard({
  requiredHours,
  expectedDailyHours,
  allowOvertime,
  workDays,
  onRequiredHoursChange,
  onExpectedDailyHoursChange,
  onOvertimeChange,
  onWorkDayToggle,
}: ProgramSetupCardProps) {
  return (
    <article className="border border-line bg-paper p-[22px] max-[480px]:p-[17px]" id="schedule">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.1em] text-muted">SETUP</p>
          <h2 className="m-0 text-lg font-semibold tracking-[-0.04em] text-ink">Program goal & schedule</h2>
        </div>
        <span className="text-[11px] tabular-nums text-quiet">01</span>
      </div>

      <div className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1">
        <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
          <span>Required hours</span>
          <div className="flex min-h-[38px] w-full items-center border border-line bg-paper pr-[9px] focus-within:border-ink">
            <input
              className="min-w-0 w-full border-0 bg-transparent px-2.5 py-[9px] text-ink outline-none focus:border-0"
              value={requiredHours}
              onChange={(event) => onRequiredHoursChange(Number(event.target.value))}
              type="number"
              min="1"
              step="1"
            />
            <span className="shrink-0 text-[8px] font-bold tracking-[0.06em] text-quiet">HOURS</span>
          </div>
        </label>
        <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
          <span>Expected per workday</span>
          <div className="flex min-h-[38px] w-full items-center border border-line bg-paper pr-[9px] focus-within:border-ink">
            <input
              className="min-w-0 w-full border-0 bg-transparent px-2.5 py-[9px] text-ink outline-none focus:border-0"
              value={expectedDailyHours}
              onChange={(event) => onExpectedDailyHoursChange(Number(event.target.value))}
              type="number"
              min="0.25"
              max="24"
              step="0.25"
            />
            <span className="shrink-0 text-[8px] font-bold tracking-[0.06em] text-quiet">HOURS</span>
          </div>
        </label>
      </div>

      <fieldset className="mb-[14px] mt-[18px] min-w-0 border-0 p-0">
        <legend className="mb-[9px] text-[11px] font-semibold text-ink">Workdays</legend>
        <div className="flex gap-1.5 max-[480px]:justify-between">
          {WEEKDAYS.map((day) => (
            <button
              aria-label={day.name}
              aria-pressed={workDays.includes(day.value)}
              className={`grid size-[30px] place-items-center border text-[10px] transition-colors max-[480px]:size-8 ${
                workDays.includes(day.value)
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line bg-paper text-muted'
              }`}
              key={day.value}
              onClick={() => onWorkDayToggle(day.value)}
              type="button"
            >
              {day.label}
            </button>
          ))}
        </div>
        <span className="mt-2 block text-[10px] text-quiet">Estimated finish skips unselected days, not holidays.</span>
      </fieldset>

      <label className="flex cursor-pointer items-center gap-2 text-[11px] text-muted">
        <input
          className="size-3.5 accent-ink"
          checked={allowOvertime}
          onChange={(event) => onOvertimeChange(event.target.checked)}
          type="checkbox"
        />
        <span>Allow hours beyond the daily target</span>
      </label>
    </article>
  )
}
