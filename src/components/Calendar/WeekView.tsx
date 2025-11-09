import React from 'react'
import { startOfWeek, addDays, format } from 'date-fns'
import { CalendarEvent } from './CalendarView.types'

interface Props {
  date: Date
  events: CalendarEvent[]
  onEventClick: (e: CalendarEvent) => void
  onSlotCreate?: (start: Date, end: Date) => void
}

export const WeekView: React.FC<Props> = ({ date, events, onEventClick, onSlotCreate }) => {
  const start = startOfWeek(date, {weekStartsOn:0})
  const days = Array.from({length:7}).map((_,i)=>addDays(start,i))
  const hours = Array.from({length:24}).map((_,i)=>i)
  return (
    <div className="flex gap-2">
      <div className="w-16">
        {hours.map(h=> <div key={h} className="h-12 text-xs">{h}:00</div>)}
      </div>
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-7">
          {days.map(d=> <div key={d.toISOString()} className="border-l min-h-[24rem]">
            <div className="text-sm p-1 font-medium">{format(d,'eee d')}</div>
            <div className="relative">
              {events.filter(ev=> new Date(ev.startDate).toDateString() === d.toDateString()).map(ev=>{
                const startHour = new Date(ev.startDate).getHours() + new Date(ev.startDate).getMinutes()/60
                const endHour = new Date(ev.endDate).getHours() + new Date(ev.endDate).getMinutes()/60
                const top = (startHour/24)*100
                const height = Math.max(((endHour - startHour)/24)*100, 3)
                return <div key={ev.id} onClick={()=>onEventClick(ev)} style={{top: `${top}%`, height: `${height}%`, backgroundColor: ev.color}} className="absolute left-2 right-2 p-1 rounded text-xs text-white overflow-hidden">{ev.title}</div>
              })}
            </div>
          </div>)}
        </div>
      </div>
    </div>
  )
}
export default WeekView
