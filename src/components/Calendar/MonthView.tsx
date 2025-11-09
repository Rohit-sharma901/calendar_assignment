import React from 'react'
import { getCalendarGrid } from '@/utils/date.utils'
import CalendarCell from './CalendarCell'
import { CalendarEvent } from './CalendarView.types'

interface Props {
  date: Date
  events: CalendarEvent[]
  onDayClick: (d: Date) => void
  onEventClick: (e: CalendarEvent) => void
}

export const MonthView: React.FC<Props> = ({ date, events, onDayClick, onEventClick }) => {
  const grid = getCalendarGrid(date)
  const rows = []
  for (let r = 0; r < 6; r++) {
    rows.push(grid.slice(r*7, r*7+7))
  }
  return (
    <div className="grid grid-rows-6 gap-1">
      <div className="grid grid-cols-7 text-center font-medium text-sm mb-2">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>
      {rows.map((week, i) => (
        <div key={i} className="grid grid-cols-7 gap-1">
          {week.map(day => <CalendarCell key={day.toISOString()} date={day} monthDate={date} events={events} onDayClick={onDayClick} onEventClick={onEventClick} />)}
        </div>
      ))}
    </div>
  )
}
export default MonthView
