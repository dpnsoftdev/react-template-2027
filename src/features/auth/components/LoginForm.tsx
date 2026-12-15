import { useState } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { AlertCircle, Lock, LogIn, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAppForm } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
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

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useAppForm({
    defaultValues: {
      username: "",
      password: "",
    },
    validators: {
      onSubmit: LoginInputSchema,
    },
    onSubmit: async ({ value }) => {
      setErrorMessage(null);

      try {
        const session = await login(value.username.trim(), value.password);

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
      }
    },
  });

  return (
    <div className="rounded-xl border border-border bg-card p-8 text-card-foreground shadow-md">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Sign in
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your account credentials to access your role dashboard.
        </p>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-utility-red-border bg-destructive-subtle px-3.5 py-3 text-sm text-destructive-subtle-foreground"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
        className="space-y-4"
        noValidate
      >
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <>
              <form.AppField name="username">
                {(field) => (
                  <field.TextField
                    id="login-username"
                    label="Username"
                    type="text"
                    autoComplete="username"
                    placeholder="buyer, supplier, or admin"
                    leftIcon={<User aria-hidden="true" />}
                    disabled={isSubmitting}
                    required
                  />
                )}
              </form.AppField>

              <form.AppField name="password">
                {(field) => (
                  <field.TextField
                    id="login-password"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    leftIcon={<Lock aria-hidden="true" />}
                    disabled={isSubmitting}
                    required
                  />
                )}
              </form.AppField>

              <form.AppForm>
                <form.SubmitButton
                  size="lg"
                  className="w-full"
                  loadingText="Signing in..."
                >
                  <LogIn aria-hidden="true" />
                  <span>Sign In</span>
                </form.SubmitButton>
              </form.AppForm>
            </>
          )}
        </form.Subscribe>
      </form>

      <Separator className="my-6" />

      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Demo Accounts (Quick Fill)
        </p>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {DEMO_CREDENTIALS.map((account) => (
                <Button
                  key={account.username}
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  onClick={() => {
                    form.setFieldValue("username", account.username);
                    form.setFieldValue("password", account.password);
                    setErrorMessage(null);
                  }}
                  className="h-auto flex-col items-start gap-0.5 bg-muted/60 px-3 py-2 text-left hover:border-primary/40 hover:bg-primary-subtle/60"
                >
                  <span className="text-xs font-semibold text-foreground">
                    {account.role}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {account.username} / {account.password}
                  </span>
                </Button>
              ))}
            </div>
          )}
        </form.Subscribe>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
