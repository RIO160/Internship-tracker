export function getLocalDateValue(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDate(value: string) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T12:00:00Z`))
}

export function formatClock(value: string) {
  if (!value) return '—'
  const [hours, minutes] = value.split(':').map(Number)
  const date = new Date()
  date.setHours(hours, minutes, 0, 0)
  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function calculateRenderedHours(
  timeIn: string,
  timeOut: string,
  breakMinutes: number,
  dailyCap: number,
) {
  const [inHour, inMinute] = timeIn.split(':').map(Number)
  const [outHour, outMinute] = timeOut.split(':').map(Number)
  const start = inHour * 60 + inMinute
  let end = outHour * 60 + outMinute

  if (end < start) end += 24 * 60

  const elapsedHours = Math.max(0, (end - start - breakMinutes) / 60)
  return Math.round(Math.min(elapsedHours, dailyCap) * 100) / 100
}

export function estimateFinishDate(
  remainingHours: number,
  expectedDailyHours: number,
  workDays: number[],
  today: Date,
) {
  if (remainingHours <= 0) return today
  if (expectedDailyHours <= 0 || workDays.length === 0) return null

  const date = new Date(today)
  date.setHours(12, 0, 0, 0)
  let remaining = remainingHours
  let daysChecked = 0

  while (remaining > 0 && daysChecked < 3650) {
    date.setDate(date.getDate() + 1)
    daysChecked += 1
    if (workDays.includes(date.getDay())) remaining -= expectedDailyHours
  }

  return remaining <= 0 ? date : null
}
