import React, { useState } from 'react'
import Modal from '@/components/primitives/Modal'
import { CalendarEvent } from './CalendarView.types'
import { Button } from '@/components/primitives/Button'

interface Props {
  open: boolean
  onClose: () => void
  onSave: (ev: CalendarEvent) => void
  onDelete?: (id: string) => void
  initial?: Partial<CalendarEvent>
}

const presets = ['#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444']

export const EventModal: React.FC<Props> = ({ open, onClose, onSave, onDelete, initial }) => {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [desc, setDesc] = useState(initial?.description ?? '')
  const [start, setStart] = useState<string>( initial?.startDate ? new Date(initial.startDate).toISOString().slice(0,16) : new Date().toISOString().slice(0,16))
  const [end, setEnd] = useState<string>( initial?.endDate ? new Date(initial.endDate).toISOString().slice(0,16) : new Date(Date.now()+1000*60*60).toISOString().slice(0,16))
  const [color, setColor] = useState(initial?.color ?? presets[0])

  const save = () => {
    if (!title.trim()) return alert('Title required')
    const ev: CalendarEvent = {
      id: initial?.id ?? 'evt-'+Math.random().toString(36).slice(2,9),
      title: title.slice(0,100),
      description: desc.slice(0,500),
      startDate: new Date(start),
      endDate: new Date(end),
      color,
      category: initial?.category
    }
    onSave(ev)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={initial?.id ? 'Edit Event' : 'Create Event'}>
      <div className="space-y-3">
        <label className="block text-sm">Title <input value={title} onChange={e=>setTitle(e.target.value)} maxLength={100} className="w-full p-2 border rounded mt-1" /></label>
        <label className="block text-sm">Description <textarea value={desc} onChange={e=>setDesc(e.target.value)} maxLength={500} className="w-full p-2 border rounded mt-1" /></label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-sm">Start <input type="datetime-local" value={start} onChange={e=>setStart(e.target.value)} className="w-full p-2 border rounded mt-1" /></label>
          <label className="block text-sm">End <input type="datetime-local" value={end} onChange={e=>setEnd(e.target.value)} className="w-full p-2 border rounded mt-1" /></label>
        </div>
        <div>
          <div className="text-sm mb-1">Color</div>
          <div className="flex gap-2">
            {presets.map(p => (
              <button key={p} onClick={()=>setColor(p)} aria-label={p} style={{backgroundColor:p}} className={`w-8 h-8 rounded ${color===p ? 'ring-2 ring-offset-1 ring-primary-500' : ''}`} />
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {initial?.id && <Button variant="danger" onClick={()=>{ if(initial.id && onDelete){ onDelete(initial.id); onClose() } }}>Delete</Button>}
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
          </div>
          <Button onClick={save}>Save</Button>
        </div>
      </div>
    </Modal>
  )
}
export default EventModal
