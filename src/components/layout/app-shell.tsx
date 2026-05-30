import { LogOut, Menu, ShieldCheck } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/auth-context";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { MobileBottomNav } from "./mobile-bottom-nav";

export function AppShell() {
  const { logout, user } = useAuth();
  const items = [
    ["/", "Overview"],
    ["/trips", "Trips"],
    ["/cars", "Cars"],
    ["/insurances", "Insurance"],
    ["/finance", "Finance"],
    ["/reports", "Reports"],
  ] as const;

  return (
    <div className="min-h-screen pb-28 md:pb-8">
      <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <aside className="hidden w-72 shrink-0 rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur md:flex md:flex-col">
          <div className="flex items-center gap-3 rounded-3xl bg-cyan-400/10 p-4">
            <div className="rounded-2xl bg-cyan-400 p-3 text-slate-950">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">
                AG Ledger
              </p>
              <h2 className="text-lg font-semibold text-white">
                Operations Hub
              </h2>
            </div>
          </div>
          <div className="mt-6 space-y-2 text-sm">
            {items.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "block rounded-2xl px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white",
                    isActive && "bg-cyan-400/10 text-cyan-200",
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="mt-auto rounded-[28px] border border-white/10 bg-slate-950/30 p-4">
            <p className="text-sm font-medium text-white">{user?.fullName}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Signed in as {user?.role}. The workspace is bound to your backend
              routes and Prisma relationships.
            </p>
            <Button
              variant="secondary"
              className="mt-4 w-full gap-2"
              onClick={() => void logout()}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.86),rgba(8,15,28,0.94))] p-4 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-5 lg:p-6">
          <div className="mb-5 flex items-center justify-between md:hidden">
            <Button variant="secondary" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">
                AG Ledger
              </p>
              <p className="text-sm font-semibold text-white">Mobile command</p>
            </div>
            <div className="h-12 w-12" />
          </div>
          <Outlet />
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
