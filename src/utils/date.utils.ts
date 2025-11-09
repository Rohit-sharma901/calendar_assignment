import { startOfMonth, endOfMonth, startOfWeek, addDays, isSameDay, format } from 'date-fns'

export const getCalendarGrid = (date: Date): Date[] => {
  const start = startOfWeek(startOfMonth(date), {weekStartsOn:0})
  const grid: Date[] = []
  for (let i = 0; i < 42; i++) {
    grid.push(addDays(start, i))
  }
  return grid
}

export const isToday = (d: Date) => isSameDay(d, new Date())

export const formatDay = (d: Date) => format(d, 'd')
export const formatMonthYear = (d: Date) => format(d, 'MMMM yyyy')
export const formatShort = (d: Date) => format(d, 'MMM d, yyyy h:mm a')
