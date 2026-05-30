import { Search } from 'lucide-react'
import { Input } from '../ui/input'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="relative block w-full sm:max-w-sm">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pl-11"
        placeholder="Search trips, plates, or customer names"
      />
    </label>
  )
}
