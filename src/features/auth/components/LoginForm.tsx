import { Link } from "@tanstack/react-router";

import { useAppForm } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";
import { QuickAccessPanel } from "@/features/auth/components/QuickAccessPanel";
import { InternalLoginInputSchema } from "@/features/auth/schemas/authSchemas";

export interface LoginFormProps {
  redirectTo?: string;
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const form = useAppForm({
    defaultValues: {
      userSso: "",
      password: "",
    },
    validators: {
      onSubmit: InternalLoginInputSchema,
    },
    onSubmit: async ({ value }) => {
      // Collect validated inputs; no further action until internal SSO flow is decided.
      void value;
      return;
    },
  });

  return (
    <AuthSplitLayout
      activeTab="login"
      title="Login to SOTD"
      subtitle="For internal users"
      footer={
        <>
          Cannot access to SOTD?{" "}
          <Link
            to="/register"
            className="font-medium text-foreground underline underline-offset-2 transition-colors hover:text-primary"
          >
            Request Access via MAP
          </Link>
        </>
      }
      bottomSection={
        /* TEMPORARY: Remove QuickAccessPanel when internal SSO login is wired */
        <QuickAccessPanel redirectTo={redirectTo} />
      }
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
        className="space-y-4"
        noValidate
      >
        <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[max-content_minmax(0,1fr)] sm:items-start sm:gap-x-6 sm:gap-y-4">
          <div className="flex flex-col gap-1.5 sm:contents">
            <Label
              htmlFor="internal-login-sso"
              className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5"
            >
              User SSO
            </Label>
            <form.AppField name="userSso">
              {(field) => (
                <field.TextField
                  id="internal-login-sso"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your SSO"
                  className="bg-muted/70"
                  fieldClassName="min-w-0"
                />
              )}
            </form.AppField>
          </div>

          <div className="flex flex-col gap-1.5 sm:contents">
            <Label
              htmlFor="internal-login-password"
              className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5"
            >
              Password
            </Label>
            <form.AppField name="password">
              {(field) => (
                <field.TextField
                  id="internal-login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter password"
                  fieldClassName="min-w-0"
                />
              )}
            </form.AppField>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <form.AppForm>
            <form.SubmitButton
              className="w-full sm:w-auto sm:min-w-[136px]"
              loadingText="Logging in..."
            >
              Login
            </form.SubmitButton>
          </form.AppForm>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
