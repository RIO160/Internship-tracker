import { useState } from 'react'
import type { FormEvent } from 'react'
import { DEFAULT_BREAK_MINUTES } from '../constants'
import type { AddLogResult, NewWorkLog } from '../types'
import { getLocalDateValue } from '../utils/time'

interface DailyLogFormProps {
  onAddLog: (entry: NewWorkLog) => AddLogResult
}

export function DailyLogForm({ onAddLog }: DailyLogFormProps) {
  const [workDate, setWorkDate] = useState(getLocalDateValue)
  const [timeIn, setTimeIn] = useState('')
  const [timeOut, setTimeOut] = useState('')
  const [breakMinutes, setBreakMinutes] = useState(DEFAULT_BREAK_MINUTES)
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = onAddLog({ workDate, timeIn, timeOut, breakMinutes, notes })
    setMessage(result.message)

    if (!result.ok) return

    setTimeIn('')
    setTimeOut('')
    setNotes('')
  }

  return (
    <article className="border border-line bg-paper p-[22px] max-[480px]:p-[17px]" id="daily-log">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.1em] text-muted">DAILY ENTRY</p>
          <h2 className="m-0 text-lg font-semibold tracking-[-0.04em] text-ink">Add a time log</h2>
        </div>
        <span className="text-[11px] tabular-nums text-quiet">02</span>
      </div>

      <form className="grid gap-[13px]" onSubmit={handleSubmit}>
        <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
          <span className="text-[11px] font-semibold text-ink">Work date</span>
          <input
            className="min-h-[38px] w-full border border-line bg-paper px-2.5 py-[9px] text-ink outline-none placeholder:text-quiet focus:border-ink"
            required
            type="date"
            value={workDate}
            onChange={(event) => setWorkDate(event.target.value)}
          />
        </label>

        <div className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1">
          <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
            <span className="text-[11px] font-semibold text-ink">Time in</span>
            <input
              className="min-h-[38px] w-full border border-line bg-paper px-2.5 py-[9px] text-ink outline-none placeholder:text-quiet focus:border-ink"
              type="time"
              value={timeIn}
              onChange={(event) => setTimeIn(event.target.value)}
            />
          </label>
          <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
            <span className="text-[11px] font-semibold text-ink">Time out</span>
            <input
              className="min-h-[38px] w-full border border-line bg-paper px-2.5 py-[9px] text-ink outline-none placeholder:text-quiet focus:border-ink"
              type="time"
              value={timeOut}
              onChange={(event) => setTimeOut(event.target.value)}
            />
          </label>
        </div>

        <label className="flex max-w-[150px] min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
          <span className="text-[11px] font-semibold text-ink">Break</span>
          <div className="flex min-h-[38px] w-full items-center border border-line bg-paper pr-[9px] focus-within:border-ink">
            <input
              className="min-w-0 w-full border-0 bg-transparent px-2.5 py-[9px] text-ink outline-none focus:border-0"
              min="0"
              step="5"
              type="number"
              value={breakMinutes}
              onChange={(event) => setBreakMinutes(Number(event.target.value))}
            />
            <span className="shrink-0 text-[8px] font-bold tracking-[0.06em] text-quiet">MIN</span>
          </div>
        </label>

        <label className="flex min-w-0 flex-col gap-[7px] text-[11px] font-semibold text-ink">
          <span className="text-[11px] font-semibold text-ink">
            Task / logbook note <em className="ml-1 text-[8px] font-bold not-italic tracking-[0.1em] text-quiet">OPTIONAL</em>
          </span>
          <textarea
            className="min-h-[58px] w-full resize-y border border-line bg-paper px-2.5 py-[9px] font-normal text-ink outline-none placeholder:text-quiet focus:border-ink"
            maxLength={240}
            placeholder="What did you work on today?"
            rows={2}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </label>

        <div className="flex items-center justify-between gap-2.5 pt-[3px] max-[480px]:items-start max-[480px]:flex-col">
          <p className="min-h-4 text-[10px] leading-[1.5] text-muted" aria-live="polite">{message}</p>
          <button
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-3.5 border border-ink bg-ink px-[13px] text-[11px] font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
            type="submit"
          >
            Add log <span className="text-base font-normal" aria-hidden="true">+</span>
          </button>
        </div>
      </form>
    </article>
  )
}
