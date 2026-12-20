import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppForm } from "@/components/ui/form";
import {
  saveSupplierExternalUser,
  toggleSupplierExternalUserActivation,
} from "@/features/suppliers/api/supplierExternalUserQueries";
import { SupplierExternalUserStatusConfirmDialog } from "@/features/suppliers/components/SupplierExternalUserStatusConfirmDialog";
import {
  SupplierExternalUserEditFormSchema,
  type SupplierExternalUser,
  type SupplierExternalUserEditFormValues,
} from "@/features/suppliers/schemas/supplierExternalUserSchemas";

export interface SupplierExternalUserEditDialogProps {
  user: SupplierExternalUser | null;
  supplierName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatUsernameAsFullName(username: string): string {
  return username
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function buildDefaultFormValues(
  user: SupplierExternalUser,
  supplierName: string,
): SupplierExternalUserEditFormValues {
  return {
    fullName: user.fullName ?? formatUsernameAsFullName(user.username),
    role: user.role ?? "Worker",
    email: user.email,
    supplierOrganization: supplierName,
    region: user.region,
    l1EscalationName: user.l1Escalation?.name ?? "Alex Morgan",
    l1EscalationTitle: user.l1Escalation?.title ?? "Support Specialist",
    l1EscalationEmail: user.l1Escalation?.email ?? "alex.morgan@example.com",
    l2EscalationName: user.l2Escalation?.name ?? "Priya Shah",
    l2EscalationTitle: user.l2Escalation?.title ?? "Support Manager",
    l2EscalationEmail: user.l2Escalation?.email ?? "priya.shah@example.com",
    l3EscalationName: user.l3Escalation?.name ?? "Jordan Lee",
    l3EscalationTitle: user.l3Escalation?.title ?? "Director of Support",
    l3EscalationEmail: user.l3Escalation?.email ?? "jordan.lee@example.com",
  };
}

interface EditUserFormContentProps {
  user: SupplierExternalUser;
  supplierName: string;
  onClose: () => void;
}

function EditUserFormContent({
  user,
  supplierName,
  onClose,
}: EditUserFormContentProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isActive = user.status === "ACTIVE";
  const displayFullName =
    user.fullName ?? formatUsernameAsFullName(user.username);

  const saveMutation = useMutation({
    mutationFn: saveSupplierExternalUser,
    onSuccess: () => {
      onClose();
    },
  });

  const activationMutation = useMutation({
    mutationFn: toggleSupplierExternalUserActivation,
    onSuccess: () => {
      setConfirmOpen(false);
      onClose();
    },
  });

  const form = useAppForm({
    defaultValues: buildDefaultFormValues(user, supplierName),
    validators: {
      onChange: SupplierExternalUserEditFormSchema,
      onSubmit: SupplierExternalUserEditFormSchema,
    },
    onSubmit: async ({ value }) => {
      const parsed = SupplierExternalUserEditFormSchema.safeParse(value);
      if (!parsed.success) {
        return;
      }

      await saveMutation.mutateAsync({
        id: user.id,
        sapVendorId: user.sapVendorId,
        data: parsed.data,
      });
    },
  });

  const handleConfirmStatusChange = () => {
    activationMutation.mutate({
      id: user.id,
      sapVendorId: user.sapVendorId,
      status: isActive ? "INACTIVE" : "ACTIVE",
    });
  };

  return (
    <>
      <DialogHeader className="border-b border-border px-6 py-4">
        <DialogTitle className="text-base font-semibold">
          {displayFullName}
        </DialogTitle>
      </DialogHeader>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="max-h-[72vh] space-y-5 overflow-y-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge variant={isActive ? "success" : "secondary"} size="md">
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </div>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Personal information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <form.AppField name="fullName">
                {(field) => (
                  <field.TextField
                    label="Full Name"
                    required
                    placeholder="Enter full name"
                  />
                )}
              </form.AppField>

              <form.AppField name="role">
                {(field) => (
                  <field.TextField
                    label="Role"
                    required
                    placeholder="Enter role"
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="email">
              {(field) => (
                <field.TextField
                  label="Email"
                  type="email"
                  required
                  placeholder="Enter email address"
                />
              )}
            </form.AppField>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Supplier information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <form.AppField name="supplierOrganization">
                {(field) => (
                  <field.TextField
                    label="Supplier Organization"
                    required
                    placeholder="Enter supplier organization"
                  />
                )}
              </form.AppField>

              <form.AppField name="region">
                {(field) => (
                  <field.TextField
                    label="Region"
                    required
                    placeholder="Enter region"
                  />
                )}
              </form.AppField>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Escalation
            </h3>

            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">
                L1 Escalation
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <form.AppField name="l1EscalationName">
                  {(field) => (
                    <field.TextField
                      label="Name"
                      required
                      placeholder="Enter name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l1EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Title"
                      required
                      placeholder="Enter title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l1EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Email"
                    type="email"
                    required
                    placeholder="Enter email address"
                  />
                )}
              </form.AppField>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">
                L2 Escalation
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <form.AppField name="l2EscalationName">
                  {(field) => (
                    <field.TextField
                      label="Name"
                      required
                      placeholder="Enter name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l2EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Title"
                      required
                      placeholder="Enter title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l2EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Email"
                    type="email"
                    required
                    placeholder="Enter email address"
                  />
                )}
              </form.AppField>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">
                L3 Escalation
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <form.AppField name="l3EscalationName">
                  {(field) => (
                    <field.TextField
                      label="Name"
                      required
                      placeholder="Enter name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l3EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Title"
                      required
                      placeholder="Enter title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l3EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Email"
                    type="email"
                    required
                    placeholder="Enter email address"
                  />
                )}
              </form.AppField>
            </div>
          </section>
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 border-t border-border px-6 py-3.5 sm:justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={saveMutation.isPending || activationMutation.isPending}
            className={
              isActive
                ? "border-utility-red-border text-destructive hover:border-destructive/40 hover:bg-destructive-subtle hover:text-destructive-subtle-foreground"
                : "border-utility-green-border text-utility-green-foreground hover:border-success/40 hover:bg-success-subtle hover:text-success-subtle-foreground"
            }
            onClick={() => setConfirmOpen(true)}
          >
            {isActive ? "Deactivate User" : "Reactivate User"}
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={saveMutation.isPending}
              onClick={onClose}
            >
              Cancel
            </Button>

            <form.AppForm>
              <form.SubmitButton
                variant="default"
                loadingText="Saving..."
                className="min-w-20"
              >
                Save
              </form.SubmitButton>
            </form.AppForm>
          </div>
        </DialogFooter>
      </form>

      <SupplierExternalUserStatusConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        mode={isActive ? "deactivate" : "reactivate"}
        fullName={displayFullName}
        username={user.username}
        supplierOrganization={supplierName}
        isPending={activationMutation.isPending}
        onConfirm={handleConfirmStatusChange}
      />
    </>
  );
}

export function SupplierExternalUserEditDialog({
  user,
  supplierName,
  open,
  onOpenChange,
}: SupplierExternalUserEditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="md"
        className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
      >
        {user && (
          <EditUserFormContent
            key={`${user.id}-${user.status}`}
            user={user}
            supplierName={supplierName}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
