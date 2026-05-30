import {
  BarChart3,
  CarFront,
  Home,
  ReceiptText,
  Route,
  ShieldCheck,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../lib/utils'

const items = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/trips', label: 'Trips', icon: Route },
  { to: '/cars', label: 'Cars', icon: CarFront },
  { to: '/insurances', label: 'Cover', icon: ShieldCheck },
  { to: '/finance', label: 'Finance', icon: ReceiptText },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-md rounded-[28px] border border-white/10 bg-slate-950/85 p-2 shadow-2xl shadow-slate-950/40 backdrop-blur md:hidden">
      <ul className="grid grid-cols-6 gap-1">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium text-slate-400 transition',
                  isActive && 'bg-cyan-400/10 text-cyan-200',
                )
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
