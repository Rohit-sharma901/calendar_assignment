import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import CalendarView from './components/Calendar/CalendarView'

const App = () => {
  return (
    <div className="min-h-screen p-6">
      <CalendarView />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
