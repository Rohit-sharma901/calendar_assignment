import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children?: React.ReactNode
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="relative max-w-xl w-full bg-white dark:bg-slate-800 p-4 rounded-xl shadow-modal z-50">
        {title && <h2 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-neutral-100">{title}</h2>}
        <div>{children}</div>
      </motion.div>
    </div>
  )
}
export default Modal
