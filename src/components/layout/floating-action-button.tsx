import { Plus } from 'lucide-react'
import { Button } from '../ui/button'

interface FloatingActionButtonProps {
  onClick: () => void
}

export function FloatingActionButton({
  onClick,
}: FloatingActionButtonProps) {
  return (
    <Button
      size="icon"
      className="fixed right-5 bottom-28 z-40 rounded-full shadow-xl shadow-cyan-950/40 md:right-8 md:bottom-8"
      onClick={onClick}
      aria-label="Create new record"
    >
      <Plus className="h-5 w-5" />
    </Button>
  )
}
