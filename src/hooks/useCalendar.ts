import { useCallback, useState } from 'react'

export const useCalendar = (initialDate: Date = new Date()) => {
  const [currentDate, setCurrentDate] = useState<Date>(initialDate)
  const [view, setView] = useState<'month'|'week'>('month')

  const goToNext = useCallback(() => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth()+1, 1))
  }, [])
  const goToPrev = useCallback(() => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth()-1, 1))
  }, [])
  const goToToday = useCallback(() => setCurrentDate(new Date()), [])
  return { currentDate, view, setView, goToNext, goToPrev, goToToday, setCurrentDate }
}
