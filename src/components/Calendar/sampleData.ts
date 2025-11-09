import { CalendarEvent } from './CalendarView.types'
export const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    description: 'Daily sync with the team',
    startDate: new Date(2024,0,15,9,0),
    endDate: new Date(2024,0,15,9,30),
    color: '#3b82f6',
    category: 'Meeting'
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    startDate: new Date(),
    endDate: new Date(Date.now()+3600000),
    color: '#10b981',
    category: 'Design'
  }
]
