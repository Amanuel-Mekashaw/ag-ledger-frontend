import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthGate } from "./auth/auth-gate";
import { AuthProvider } from "./auth/auth-context";
import { AppShell } from "./components/layout/app-shell";
import { queryClient } from "./lib/query-client";
import { DashboardPage } from "./pages/dashboard-page";
import { CarsPage } from "./pages/cars-page";
import { FinancePage } from "./pages/finance-page";
import { InsurancesPage } from "./pages/insurances-page";
import { ReportsPage } from "./pages/reports-page";
import { TripsPage } from "./pages/trips-page";
import { Toaster } from "sonner";
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AuthGate>
          <BrowserRouter>
            <Routes>
              <Route element={<AppShell />}>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/trips" element={<TripsPage />} />
                <Route path="/cars" element={<CarsPage />} />
                <Route path="/insurances" element={<InsurancesPage />} />
                <Route path="/finance" element={<FinancePage />} />
                <Route path="/reports" element={<ReportsPage />} />
              </Route>
            </Routes>
            {/* <Toaster /> */}
          </BrowserRouter>
        </AuthGate>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
