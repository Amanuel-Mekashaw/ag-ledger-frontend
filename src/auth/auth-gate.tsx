import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { ReactNode } from "react";
import { loginSchema, type LoginInput } from "../api/schemas";
import { useAuth } from "./auth-context";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Toaster } from "sonner";
import { toast } from "sonner";

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof error.response === "object" &&
    error.response !== null &&
    "data" in error.response &&
    typeof error.response.data === "object" &&
    error.response.data !== null &&
    "message" in error.response.data &&
    typeof error.response.data.message === "string"
  ) {
    return error.response.data.message;
  }

  return "Unable to sign in right now.";
}

export function AuthGate({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading, login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-300">
        Loading session...
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Toaster />
      {/* <Toaster richColors={true} /> */}
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-950/75 p-6 shadow-2xl shadow-slate-950/45 backdrop-blur">
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-3xl bg-cyan-400 p-4 text-slate-950">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">
              AG Ledger
            </p>
            <h1 className="text-2xl font-semibold text-white">Sign in</h1>
          </div>
        </div>
        <form
          className="space-y-4"
          onSubmit={form.handleSubmit(async (values) => {
            setError(null);
            try {
              await login(values);
              toast.success("Signed in successfully");
            } catch (loginError) {
              const msg = getErrorMessage(loginError);
              setError(msg);
              toast.error(msg);
            }
          })}
        >
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              {...form.register("email")}
              placeholder="admin@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input {...form.register("password")} type="password" />
          </div>
          {error ? (
            <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </p>
          ) : null}
          <Button variant={"primary"} className="w-full" type="submit">
            Enter workspace
          </Button>
        </form>
      </div>
    </div>
  );
}
