import React, { useMemo } from 'react'
import { CalendarEvent } from './CalendarView.types'
import { formatDay, isToday } from '@/utils/date.utils'
import clsx from 'clsx'

interface Props {
  date: Date
  monthDate: Date
  events: CalendarEvent[]
  onDayClick?: (d: Date) => void
  onEventClick?: (e: CalendarEvent) => void
}

export const CalendarCell: React.FC<Props> = React.memo(({ date, monthDate, events, onDayClick, onEventClick }) => {
  const isOtherMonth = date.getMonth() !== monthDate.getMonth()
  const today = isToday(date)
  const evs = events.filter(e => new Date(e.startDate).toDateString() === date.toDateString())
  return (
    <div role="button" tabIndex={0} aria-label={`${date.toDateString()}, ${evs.length} events`} onClick={() => onDayClick?.(date)} onKeyDown={e => { if(e.key==='Enter') onDayClick?.(date) }} className={clsx('border p-2 h-36 cursor-pointer hover:bg-neutral-50 transition-colors', isOtherMonth && 'text-neutral-400')}>
      <div className="flex justify-between items-start mb-1">
        <span className="text-sm font-medium">{formatDay(date)}</span>
        {today && <span className="w-6 h-6 bg-primary-500 rounded-full text-white text-xs flex items-center justify-center">•</span>}
      </div>
      <div className="space-y-1 overflow-hidden">
        {evs.slice(0,3).map(ev => (
          <div key={ev.id} onClick={(evClick)=>{ evClick.stopPropagation(); onEventClick?.(ev) }} className="text-xs px-2 py-1 rounded truncate" style={{backgroundColor: ev.color ?? '#3b82f6'}}>
            {ev.title}
          </div>
        ))}
        {evs.length > 3 && <button className="text-xs text-primary-600 hover:underline">+{evs.length - 3} more</button>}
      </div>
    </div>
  )
})
export default CalendarCell
