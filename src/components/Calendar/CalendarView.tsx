import React, { useMemo, useState, useCallback } from 'react'
import { CalendarEvent } from './CalendarView.types'
import { useCalendar } from '@/hooks/useCalendar'
import MonthView from './MonthView'
import WeekView from './WeekView'
import EventModal from './EventModal'
import { sampleEvents } from './sampleData'
import { formatMonthYear } from '@/utils/date.utils'
import { Button } from '../primitives/Button'
import { motion } from 'framer-motion'

const CalendarView: React.FC = () => {
  const { currentDate, view, setView, goToNext, goToPrev, goToToday, setCurrentDate } = useCalendar(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>(sampleEvents)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<CalendarEvent | undefined>()
  const [dark, setDark] = useState(false)

  const openCreate = (date?: Date) => {
    setEditing(date ? { id:'', title:'', startDate: date, endDate: new Date(date.getTime()+3600000), color:'#3b82f6' } : undefined)
    setModalOpen(true)
  }

  const onSave = (ev: CalendarEvent) => {
    setEvents(prev => {
      const exists = prev.find(p=>p.id===ev.id)
      if (exists) return prev.map(p=>p.id===ev.id?ev:p)
      return [...prev, ev]
    })
  }
  const onDelete = (id:string) => setEvents(prev=>prev.filter(p=>p.id!==id))
  const onEventClick = (ev: CalendarEvent) => { setEditing(ev); setModalOpen(true) }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Button onClick={goToPrev}>&lt;</Button>
          <Button onClick={goToToday} variant="ghost">Today</Button>
          <Button onClick={goToNext}>&gt;</Button>
          <div className="ml-4 text-lg font-semibold">{formatMonthYear(currentDate)}</div>
        </div>
        <div className="flex items-center gap-2">
          <select value={view} onChange={e=>setView(e.target.value as any)} className="p-2 border rounded bg-white dark:bg-slate-700">
            <option value="month">Month</option>
            <option value="week">Week</option>
          </select>
          <Button onClick={()=>openCreate()}>+ Event</Button>
          <button onClick={()=>{ setDark(d=>!d); document.documentElement.classList.toggle('dark') }} aria-label="toggle theme" className="p-2 rounded bg-neutral-100 dark:bg-slate-700">Theme</button>
        </div>
      </div>

      <motion.div layout initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.2}}>
        {view === 'month' ? (
          <MonthView date={currentDate} events={events} onDayClick={(d)=>openCreate(d)} onEventClick={onEventClick} />
        ) : (
          <WeekView date={currentDate} events={events} onEventClick={onEventClick} />
        )}
      </motion.div>

      <EventModal open={modalOpen} onClose={()=>setModalOpen(false)} onSave={onSave} onDelete={onDelete} initial={editing} />
    </div>
  )
}

export default CalendarView
