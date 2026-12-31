export type WorkLogStatus = 'counted' | 'incomplete'

export interface WorkLog {
  id: string
  workDate: string
  timeIn: string
  timeOut: string
  breakMinutes: number
  renderedHours: number
  status: WorkLogStatus
  notes: string
}

export interface NewWorkLog {
  workDate: string
  timeIn: string
  timeOut: string
  breakMinutes: number
  notes: string
}

export type AddLogResult =
  | { ok: true; message: string }
  | { ok: false; message: string }
