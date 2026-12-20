import { Link } from "@tanstack/react-router";

import { useAppForm, type SelectOption } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";
import { RequestAccessInputSchema } from "@/features/auth/schemas/authSchemas";

const USER_ROLE_OPTIONS: ReadonlyArray<SelectOption> = [
  { label: "Key User", value: "Key User" },
  { label: "System Admin", value: "System Admin" },
  { label: "Buyer", value: "Buyer" },
  { label: "Supplier", value: "Supplier" },
  { label: "Viewer", value: "Viewer" },
];

const USER_GROUP_OPTIONS: ReadonlyArray<SelectOption> = [
  { label: "BHT Engineering", value: "BHT Engineering" },
  { label: "Supply Chain Operations", value: "Supply Chain Operations" },
  { label: "Procurement", value: "Procurement" },
  { label: "Quality Assurance", value: "Quality Assurance" },
  { label: "Logistics", value: "Logistics" },
];

const MANUFACTURING_SITE_OPTIONS: ReadonlyArray<SelectOption> = [
  { label: "Plant A - Houston", value: "Plant A - Houston" },
  { label: "Plant B - Greenville", value: "Plant B - Greenville" },
  { label: "Plant C - Schenectady", value: "Plant C - Schenectady" },
  { label: "Plant D - Monterrey", value: "Plant D - Monterrey" },
];

export function RegisterForm() {
  const form = useAppForm({
    defaultValues: {
      userSso: "",
      userRole: "",
      userGroup: "",
      manufacturingSite: "",
    },
    validators: {
      onSubmit: RequestAccessInputSchema,
    },
    onSubmit: async ({ value }) => {
      // Collect validated inputs; no further action until request access flow is decided.
      void value;
      return;
    },
  });

  return (
    <AuthSplitLayout
      activeTab="register"
      title="Request Access"
      subtitle="For internal users"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-foreground underline underline-offset-2 transition-colors hover:text-primary"
          >
            Login
          </Link>
        </>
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
              htmlFor="request-access-sso"
              className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5"
            >
              User SSO
            </Label>
            <form.AppField name="userSso">
              {(field) => (
                <field.TextField
                  id="request-access-sso"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your SSO"
                  fieldClassName="min-w-0"
                />
              )}
            </form.AppField>
          </div>

          <div className="flex flex-col gap-1.5 sm:contents">
            <Label
              required
              className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5"
            >
              User Role
            </Label>
            <form.AppField name="userRole">
              {(field) => (
                <field.SelectField
                  placeholder="Choose one"
                  options={USER_ROLE_OPTIONS}
                  fieldClassName="min-w-0"
                />
              )}
            </form.AppField>
          </div>

          <div className="flex flex-col gap-1.5 sm:contents">
            <Label
              required
              className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5"
            >
              User Group
            </Label>
            <form.AppField name="userGroup">
              {(field) => (
                <field.SelectField
                  placeholder="Choose one"
                  options={USER_GROUP_OPTIONS}
                  fieldClassName="min-w-0"
                />
              )}
            </form.AppField>
          </div>

          <div className="flex flex-col gap-1.5 sm:contents">
            <Label className="text-xs font-medium whitespace-nowrap text-muted-foreground sm:pt-2.5">
              Manufacturing Site
            </Label>
            <form.AppField name="manufacturingSite">
              {(field) => (
                <field.SelectField
                  placeholder="Choose one"
                  options={MANUFACTURING_SITE_OPTIONS}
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
              loadingText="Sending..."
            >
              Send Request
            </form.SubmitButton>
          </form.AppForm>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
