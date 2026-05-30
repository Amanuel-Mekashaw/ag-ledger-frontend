import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './button'

interface MobileDrawerProps {
  open: boolean
  title: string
  description: string
  onClose: () => void
  children: ReactNode
}

export function MobileDrawer({
  open,
  title,
  description,
  onClose,
  children,
}: MobileDrawerProps) {
  const content = (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-slate-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.section
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-[32px] border border-white/10 bg-slate-950 px-5 pb-8 pt-5 shadow-2xl shadow-slate-950/50 md:left-auto md:right-8 md:top-8 md:w-[26rem] md:rounded-[32px] md:pb-5"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{description}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            {children}
          </motion.section>
        </>
      ) : null}
    </AnimatePresence>
  )

  return createPortal(content, document.body)
}
