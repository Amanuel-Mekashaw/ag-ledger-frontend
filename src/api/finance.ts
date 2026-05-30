import { http, unwrap } from "./http";
import type { Expense, Income } from "../types/domain";
import type { ExpenseInput, IncomeInput } from "./schemas";
import { toast } from "sonner";

interface IncomeListResponse {
  data: Income[];
  total: number;
}

interface ExpenseListResponse {
  data: Expense[];
  total: number;
}

export function listIncomes(
  params?: Record<string, string | number | boolean | undefined>,
) {
  return unwrap<IncomeListResponse>(http.get("/incomes", { params }));
}

export function listExpenses(
  params?: Record<string, string | number | boolean | undefined>,
) {
  return unwrap<ExpenseListResponse>(http.get("/expenses", { params }));
}

export function listIncomeRange(from: string, to: string) {
  return unwrap<Income[]>(
    http.get("/incomes/byrange", { params: { from, to } }),
  );
}

export function listExpenseRange(from: string, to: string) {
  return unwrap<Expense[]>(
    http.get("/expenses/byrange", { params: { from, to } }),
  );
}

export function createIncome(payload: IncomeInput) {
  return unwrap<Income>(http.post("/incomes", payload));
}

export function updateIncome(id: string, payload: Partial<IncomeInput>) {
  return unwrap<Income>(http.patch(`/incomes/${id}`, payload));
}

export function deleteIncome(id: string) {
  return unwrap<null>(http.delete(`/incomes/${id}`));
}

export function restoreIncome(id: string) {
  return unwrap<Income>(http.post(`/incomes/${id}/restore`));
}

export function createExpense(payload: ExpenseInput) {
  return unwrap<Expense>(
    http
      .post("/expenses", {
        ...payload,
        tripId: payload.tripId || null,
        carId: payload.carId || null,
        receiptUrl: payload.receiptUrl || "",
        transactionType: "EXPENSE",
      })
      .then((res: any) => {
        toast.success(res?.message || "Expense created successfully");
        return res;
      })
      .catch((err: any) => {
        toast.error(err?.error?.message || "Failed to create expense");
        return err;
      }),
  );
}

export function updateExpense(id: string, payload: Partial<ExpenseInput>) {
  return unwrap<Expense>(
    http
      .patch(`/expenses/${id}`, {
        ...payload,
        tripId: payload.tripId || null,
        carId: payload.carId || null,
        receiptUrl: payload.receiptUrl || "",
        transactionType: "EXPENSE",
      })
      .then((res: any) => {
        toast.success(res?.message || "Expense updated successfully", {
          duration: 5000,
        });
        return res;
      })
      .catch((err: any) => {
        toast.error(err?.error?.message || "Failed to update expense", {
          duration: 5000,
        });
        return err;
      }),
  );
}

export function deleteExpense(id: string) {
  return unwrap<null>(http.delete(`/expenses/${id}`))
    .then((res: any) => {
      toast.success(res?.message || "Expense deleted successfully", {
        duration: 5000,
      });
      return res;
    })
    .catch((err: any) => {
      toast.error(err?.response?.data?.message || "Failed to delete expense", {
        duration: 5000,
      });
      return err;
    });
}

export function restoreExpense(id: string) {
  return unwrap<Expense>(
    http
      .post(`/expenses/${id}/restore`)
      .then((res: any) => {
        toast.success(res?.message || "Expense Restored successfully", {
          duration: 5000,
        });
        return res;
      })
      .catch((err: any) => {
        toast.error(err?.error?.message || "Failed to restore expense", {
          duration: 5000,
        });
        return err;
      }),
  );
}
