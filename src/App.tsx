import { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { MetricsGrid } from './features/dashboard/components/MetricsGrid'
import { PageHeading } from './features/dashboard/components/PageHeading'
import { ProgressPanel } from './features/dashboard/components/ProgressPanel'
import { DailyLogForm } from './features/internship/components/DailyLogForm'
import { ProgramSetupCard } from './features/internship/components/ProgramSetupCard'
import { RecentLogs } from './features/internship/components/RecentLogs'
import {
  DEFAULT_DAILY_HOURS,
  DEFAULT_REQUIRED_HOURS,
  DEFAULT_WORK_DAYS,
} from './features/internship/constants'
import type { AddLogResult, NewWorkLog, WorkLog } from './features/internship/types'
import {
  calculateRenderedHours,
  estimateFinishDate,
  getLocalDateValue,
} from './features/internship/utils/time'

function App() {
  const [today] = useState(() => new Date())
  const [requiredHours, setRequiredHours] = useState(DEFAULT_REQUIRED_HOURS)
  const [expectedDailyHours, setExpectedDailyHours] = useState(DEFAULT_DAILY_HOURS)
  const [allowOvertime, setAllowOvertime] = useState(false)
  const [workDays, setWorkDays] = useState(DEFAULT_WORK_DAYS)
  const [logs, setLogs] = useState<WorkLog[]>([])

  const totalRendered = logs.reduce(
    (total, log) => total + (log.status === 'counted' ? log.renderedHours : 0),
    0,
  )
  const safeRequiredHours = Math.max(0, requiredHours)
  const goalSet = safeRequiredHours > 0
  const remainingHours = Math.max(0, safeRequiredHours - totalRendered)
  const completion = goalSet
    ? Math.min(100, (totalRendered / safeRequiredHours) * 100)
    : 0
  const renderedDays = new Set(
    logs.filter((log) => log.status === 'counted').map((log) => log.workDate),
  ).size
  const projectedDate = goalSet
    ? estimateFinishDate(remainingHours, expectedDailyHours, workDays, today)
    : null
  const sortedLogs = [...logs].sort((a, b) => b.workDate.localeCompare(a.workDate))

  function toggleWorkDay(day: number) {
    setWorkDays((current) =>
      current.includes(day) ? current.filter((value) => value !== day) : [...current, day].sort(),
    )
  }

  function addLog(entry: NewWorkLog): AddLogResult {
    if (!entry.timeIn && !entry.timeOut) {
      return { ok: false, message: 'Enter at least one punch time to add a log.' }
    }

    if (expectedDailyHours <= 0) {
      return { ok: false, message: 'Set expected workday hours above zero first.' }
    }

    if (logs.some((log) => log.workDate === entry.workDate)) {
      return { ok: false, message: 'There is already a log for this date. Remove it before adding another.' }
    }

    const status = entry.timeIn && entry.timeOut ? 'counted' : 'incomplete'
    const renderedHours =
      status === 'counted'
        ? calculateRenderedHours(
            entry.timeIn,
            entry.timeOut,
            entry.breakMinutes,
            allowOvertime ? Number.POSITIVE_INFINITY : expectedDailyHours,
          )
        : 0

    setLogs((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        ...entry,
        notes: entry.notes.trim(),
        renderedHours,
        status,
      },
    ])
    return { ok: true, message: 'Added to this preview. Entries are cleared when you reload.' }
  }

  function removeLog(id: string) {
    setLogs((current) => current.filter((log) => log.id !== id))
  }

  return (
    <div className="grid min-h-screen grid-cols-[232px_minmax(0,1fr)] font-sans text-ink max-[720px]:block">
      <Sidebar />
      <main className="min-w-0" id="overview">
        <Topbar today={today} />
        <div className="mx-auto w-full max-w-[1120px] px-10 pb-6 pt-[38px] max-[1000px]:px-6 max-[720px]:px-[18px] max-[720px]:pb-5 max-[720px]:pt-[26px]">
          <PageHeading />
          <ProgressPanel
            completion={completion}
            goalSet={goalSet}
            projectedDate={projectedDate}
            remainingHours={remainingHours}
            requiredHours={safeRequiredHours}
            totalRendered={totalRendered}
          />
          <MetricsGrid
            allowOvertime={allowOvertime}
            expectedDailyHours={expectedDailyHours}
            remainingHours={remainingHours}
            renderedDays={renderedDays}
            requiredHours={safeRequiredHours}
          />

          <section className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[14px] max-[1000px]:grid-cols-1">
            <ProgramSetupCard
              allowOvertime={allowOvertime}
              expectedDailyHours={expectedDailyHours}
              onExpectedDailyHoursChange={setExpectedDailyHours}
              onOvertimeChange={setAllowOvertime}
              onRequiredHoursChange={setRequiredHours}
              onWorkDayToggle={toggleWorkDay}
              requiredHours={requiredHours}
              workDays={workDays}
            />
            <DailyLogForm onAddLog={addLog} />
          </section>

          <RecentLogs logs={sortedLogs} onRemove={removeLog} />
          <footer className="flex justify-between gap-3 pt-5 text-[8px] font-bold tracking-[0.1em] text-quiet max-[480px]:flex-col">
            <span>INTERNSHIP TRACKER · MVP PREVIEW</span>
            <span>DATABASE CONNECTION: NOT SET · {getLocalDateValue(today)}</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
