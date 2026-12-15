import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, UserPlus } from "lucide-react";

import { useAppForm, type SelectOption } from "@/components/ui/form";
import {
  RegisterInputSchema,
  type WorkspaceRole,
} from "@/features/auth/schemas/authSchemas";

const ACCOUNT_TYPE_OPTIONS: ReadonlyArray<SelectOption> = [
  { label: "Buyer", value: "Buyer" },
  { label: "Supplier", value: "Supplier" },
];

export function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useAppForm({
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      role: "Buyer" as WorkspaceRole,
      password: "",
    },
    validators: {
      onSubmit: RegisterInputSchema,
    },
    onSubmit: async () => {
      setSubmitted(true);
    },
  });

  return (
    <div className="rounded-xl border border-border bg-card p-8 text-card-foreground shadow-md">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Create an account
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Request access to the OrderTrack logistics platform.
        </p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-utility-green-border bg-success-subtle px-3.5 py-3 text-sm text-success-subtle-foreground"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Access request recorded. You can sign in using one of the demo
            accounts while approval is pending.
          </span>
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
        <form.AppField name="fullName">
          {(field) => (
            <field.TextField
              id="register-name"
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              required
            />
          )}
        </form.AppField>

        <form.AppField name="username">
          {(field) => (
            <field.TextField
              id="register-username"
              label="Username"
              type="text"
              autoComplete="username"
              placeholder="alex.morgan"
              required
            />
          )}
        </form.AppField>

        <form.AppField name="email">
          {(field) => (
            <field.TextField
              id="register-email"
              label="Work Email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              required
            />
          )}
        </form.AppField>

        <form.AppField name="role">
          {(field) => (
            <field.SelectField
              label="Account Type"
              placeholder="Select an account type"
              options={ACCOUNT_TYPE_OPTIONS}
              required
            />
          )}
        </form.AppField>

        <form.AppField name="password">
          {(field) => (
            <field.TextField
              id="register-password"
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              required
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton
            size="lg"
            className="w-full"
            loadingText="Creating account..."
          >
            <UserPlus aria-hidden="true" />
            <span>Create Account</span>
          </form.SubmitButton>
        </form.AppForm>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
