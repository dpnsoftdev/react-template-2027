import { useState, type FormEvent } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { DEMO_CREDENTIALS } from "@/features/auth/api/mockAuth";
import { LoginInputSchema } from "@/features/auth/schemas/authSchemas";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { getDefaultRouteByRole } from "@/features/auth/utils/authUtils";

export interface LoginFormProps {
  redirectTo?: string;
}

function isSafeRedirect(target?: string): target is string {
  if (!target) {
    return false;
  }
  if (!target.startsWith("/") || target.startsWith("//")) {
    return false;
  }
  if (
    target === "/" ||
    target.startsWith("/login") ||
    target.startsWith("/register")
  ) {
    return false;
  }
  return true;
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const validation = LoginInputSchema.safeParse({ username, password });
    if (!validation.success) {
      setErrorMessage(
        validation.error.issues[0]?.message ??
          "Please enter valid credentials.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const session = await login(
        validation.data.username,
        validation.data.password,
      );

      router.update({
        context: {
          ...router.options.context,
          auth: useAuthStore.getState(),
        },
      });

      if (isSafeRedirect(redirectTo)) {
        router.history.replace(redirectTo);
        await router.load();
      } else {
        await navigate({
          to: getDefaultRouteByRole(session.user.role),
          replace: true,
        });
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please check your credentials.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card-panel p-8 shadow-md">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sign in
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Enter your account credentials to access your role dashboard.
        </p>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700"
        >
          <span
            className="i-lucide-alert-circle text-base shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="login-username"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Username
          </label>
          <div className="relative">
            <span
              className="i-lucide-user text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="buyer, supplier, or admin"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <span
              className="i-lucide-lock text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full py-2.5 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <span
                className="i-lucide-loader-2 text-base animate-spin"
                aria-hidden="true"
              />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span className="i-lucide-log-in text-base" aria-hidden="true" />
              <span>Sign In</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
          Demo Accounts (Quick Fill)
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {DEMO_CREDENTIALS.map((account) => (
            <button
              key={account.username}
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setUsername(account.username);
                setPassword(account.password);
                setErrorMessage(null);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/50 cursor-pointer disabled:opacity-50"
            >
              <span className="block text-xs font-semibold text-slate-900">
                {account.role}
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                {account.username} / {account.password}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
