import type { WorkLog } from '../types'
import { formatClock, formatDate } from '../utils/time'

interface RecentLogsProps {
  logs: WorkLog[]
  onRemove: (id: string) => void
}

export function RecentLogs({ logs, onRemove }: RecentLogsProps) {
  return (
    <section className="mt-[14px] border border-line bg-paper p-[22px] max-[480px]:p-[17px]" id="history">
      <div className="mb-[18px] flex items-center justify-between gap-3">
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.1em] text-muted">RECORDS</p>
          <h2 className="m-0 text-lg font-semibold tracking-[-0.04em] text-ink">Recent logs</h2>
        </div>
        <span className="text-[9px] font-bold tracking-[0.1em] text-muted">{logs.length.toString().padStart(2, '0')} ENTRIES</span>
      </div>

      {logs.length === 0 ? (
        <div className="grid min-h-[150px] content-center justify-items-center border border-dashed border-line text-center">
          <span className="text-2xl leading-none text-muted" aria-hidden="true">—</span>
          <strong className="mt-[9px] text-xs font-semibold text-ink">No time logs yet</strong>
          <p className="mt-[5px] text-[11px] text-muted">Add your first daily entry to see it here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[11px]">
            <thead>
              <tr>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">DATE</th>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">TIME IN</th>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">TIME OUT</th>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">RENDERED</th>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">STATUS</th>
                <th className="whitespace-nowrap border-b border-line p-3 text-[9px] font-bold tracking-[0.08em] text-muted" scope="col">NOTE</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="whitespace-nowrap border-b border-line p-3 text-ink">{formatDate(log.workDate)}</td>
                  <td className="whitespace-nowrap border-b border-line p-3 text-ink">{formatClock(log.timeIn)}</td>
                  <td className="whitespace-nowrap border-b border-line p-3 text-ink">{formatClock(log.timeOut)}</td>
                  <td className="whitespace-nowrap border-b border-line p-3 text-ink">{log.renderedHours.toFixed(2)} h</td>
                  <td className="whitespace-nowrap border-b border-line p-3">
                    <span className={`inline-block border px-1.5 py-1 text-[9px] uppercase ${
                      log.status === 'counted'
                        ? 'border-ink text-ink'
                        : 'border-line text-muted'
                    }`}>{log.status}</span>
                  </td>
                  <td className="max-w-[220px] overflow-hidden text-ellipsis whitespace-nowrap border-b border-line p-3 text-ink">{log.notes || '—'}</td>
                  <td className="whitespace-nowrap border-b border-line p-3">
                    <button
                      aria-label={`Remove log for ${formatDate(log.workDate)}`}
                      className="border-0 bg-transparent p-1 text-[10px] text-muted underline underline-offset-2 hover:text-ink"
                      onClick={() => onRemove(log.id)}
                      type="button"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
