/**
 * TEMPORARY QUICK ACCESS WRAPPER
 * Preserves the legacy mock login form and demo account quick-fill so developers
 * can continue signing into the dashboard while the new SSO login is not yet wired.
 *
 * Removal guide: Delete this file and remove `<QuickAccessPanel />` from `LoginForm.tsx`.
 */

import { useState } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import {
  AlertCircle,
  ChevronDown,
  KeyRound,
  Lock,
  LogIn,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useAppForm } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { DEMO_CREDENTIALS } from "@/features/auth/api/mockAuth";
import { LoginInputSchema } from "@/features/auth/schemas/authSchemas";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { getDefaultRouteByRole } from "@/features/auth/utils/authUtils";

export interface QuickAccessPanelProps {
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

export function QuickAccessPanel({ redirectTo }: QuickAccessPanelProps) {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const router = useRouter();

  const [open, setOpen] = useState(false);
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
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      data-slot="quick-access-panel"
      className="rounded-xl border border-dashed border-border bg-muted/40"
    >
      <CollapsibleTrigger
        render={
          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        }
      >
        <span className="inline-flex items-center gap-2">
          <KeyRound className="size-3.5 text-primary" aria-hidden="true" />
          <span className="font-semibold text-foreground">Quick Access</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </CollapsibleTrigger>

      <CollapsibleContent className="border-t border-border px-4 py-4 sm:px-5 sm:py-5">
        {errorMessage ? (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-lg border border-utility-red-border bg-destructive-subtle px-3.5 py-2.5 text-xs text-destructive-subtle-foreground"
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
          className="space-y-3.5"
          noValidate
        >
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <>
                <form.AppField name="username">
                  {(field) => (
                    <field.TextField
                      id="quick-access-username"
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
                      id="quick-access-password"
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
                    size="default"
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

        <Separator className="my-4" />

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
                    className="h-auto w-full min-w-0 flex-col items-start gap-0.5 bg-background px-2.5 py-2 text-left hover:border-primary/40 hover:bg-primary-subtle/60"
                  >
                    <span className="max-w-full truncate text-xs font-semibold text-foreground">
                      {account.role}
                    </span>
                    <span className="max-w-full truncate text-[11px] font-normal text-muted-foreground">
                      {account.username} / {account.password}
                    </span>
                  </Button>
                ))}
              </div>
            )}
          </form.Subscribe>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
