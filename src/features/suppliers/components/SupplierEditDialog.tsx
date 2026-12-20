import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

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
  saveSupplier,
  toggleSupplierActivation,
} from "@/features/suppliers/api/supplierQueries";
import { SupplierStatusConfirmDialog } from "@/features/suppliers/components/SupplierStatusConfirmDialog";
import {
  SupplierEditFormSchema,
  type Supplier,
  type SupplierEditFormValues,
} from "@/features/suppliers/schemas/supplierSchemas";

export interface SupplierEditDialogProps {
  supplier: Supplier | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function buildDefaultFormValues(supplier: Supplier): SupplierEditFormValues {
  return {
    sapVendorId: supplier.sapVendorId,
    name: supplier.name,
    vat: supplier.vat,
    manufacturingLocation: supplier.manufacturingLocation ?? "",
    role: "Vendor",
    representativeEmail: supplier.representative ?? "",
    delayFocus: supplier.delayFocus,
    l1EscalationName: "Maya Patel",
    l1EscalationTitle: "Support Specialist",
    l1EscalationEmail: "maya.patel@example.com",
    l2EscalationName: "Daniel Kim",
    l2EscalationTitle: "Support Manager",
    l2EscalationEmail: "daniel.kim@example.com",
    l3EscalationName: "Olivia Brooks",
    l3EscalationTitle: "Director of Support",
    l3EscalationEmail: "olivia.brooks@example.com",
  };
}

const READ_ONLY_INPUT_CLASS =
  "cursor-default bg-muted text-muted-foreground focus-visible:border-input focus-visible:shadow-none";

interface EditSupplierFormContentProps {
  supplier: Supplier;
  onClose: () => void;
}

function EditSupplierFormContent({
  supplier,
  onClose,
}: EditSupplierFormContentProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isActive = supplier.status === "ACTIVE";

  const saveMutation = useMutation({
    mutationFn: saveSupplier,
    onSuccess: () => {
      onClose();
    },
  });

  const activationMutation = useMutation({
    mutationFn: toggleSupplierActivation,
    onSuccess: () => {
      setConfirmOpen(false);
      onClose();
    },
  });

  const form = useAppForm({
    defaultValues: buildDefaultFormValues(supplier),
    validators: {
      onChange: SupplierEditFormSchema,
      onSubmit: SupplierEditFormSchema,
    },
    onSubmit: async ({ value }) => {
      const parsed = SupplierEditFormSchema.safeParse(value);
      if (!parsed.success) {
        return;
      }

      await saveMutation.mutateAsync({
        id: supplier.id,
        data: parsed.data,
      });
    },
  });

  const handleConfirmStatusChange = () => {
    activationMutation.mutate({
      id: supplier.id,
      status: isActive ? "INACTIVE" : "ACTIVE",
    });
  };

  return (
    <>
      <DialogHeader className="border-b border-border px-6 py-4">
        <DialogTitle className="text-base font-semibold">
          Edit supplier information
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
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Supplier Information
            </h3>

            <form.AppField name="sapVendorId">
              {(field) => (
                <field.TextField
                  label="SAP Vendor Code"
                  readOnly
                  className={READ_ONLY_INPUT_CLASS}
                />
              )}
            </form.AppField>

            <form.AppField name="name">
              {(field) => (
                <field.TextField
                  label="Supplier name"
                  readOnly
                  className={READ_ONLY_INPUT_CLASS}
                />
              )}
            </form.AppField>

            <form.AppField name="vat">
              {(field) => (
                <field.TextField
                  label="Tax Code"
                  readOnly
                  className={READ_ONLY_INPUT_CLASS}
                />
              )}
            </form.AppField>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <form.AppField name="manufacturingLocation">
                {(field) => (
                  <field.TextField
                    label="Manufacturing location"
                    readOnly
                    className={READ_ONLY_INPUT_CLASS}
                  />
                )}
              </form.AppField>

              <form.AppField name="role">
                {(field) => (
                  <field.TextField
                    label="Role"
                    readOnly
                    className={READ_ONLY_INPUT_CLASS}
                  />
                )}
              </form.AppField>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Representative Details
            </h3>

            <form.AppField name="representativeEmail">
              {(field) => (
                <field.TextField
                  label="Email"
                  type="email"
                  readOnly
                  className={READ_ONLY_INPUT_CLASS}
                  description="The system will send an email to this address, the receiver will create account with this email and become the first member of the supplier workspace."
                />
              )}
            </form.AppField>
          </section>

          <section className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
            <h3 className="text-sm font-semibold text-foreground">
              Monitoring
            </h3>

            <form.AppField name="delayFocus">
              {(field) => <field.CheckboxField label="Delay Focus" />}
            </form.AppField>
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
                      label="Full name"
                      required
                      placeholder="Enter full name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l1EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Job title"
                      required
                      placeholder="Enter job title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l1EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Work email"
                    type="email"
                    required
                    placeholder="Enter work email"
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
                      label="Full name"
                      required
                      placeholder="Enter full name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l2EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Job title"
                      required
                      placeholder="Enter job title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l2EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Work email"
                    type="email"
                    required
                    placeholder="Enter work email"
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
                      label="Full name"
                      required
                      placeholder="Enter full name"
                    />
                  )}
                </form.AppField>

                <form.AppField name="l3EscalationTitle">
                  {(field) => (
                    <field.TextField
                      label="Job title"
                      required
                      placeholder="Enter job title"
                    />
                  )}
                </form.AppField>
              </div>
              <form.AppField name="l3EscalationEmail">
                {(field) => (
                  <field.TextField
                    label="Work email"
                    type="email"
                    required
                    placeholder="Enter work email"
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
            {isActive ? "Deactivate Supplier" : "Reactivate Supplier"}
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

      <SupplierStatusConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        mode={isActive ? "deactivate" : "reactivate"}
        supplierName={supplier.name}
        sapVendorId={supplier.sapVendorId}
        externalUserCount={supplier.userCount ?? 0}
        isPending={activationMutation.isPending}
        onConfirm={handleConfirmStatusChange}
      />
    </>
  );
}

export function SupplierEditDialog({
  supplier,
  open,
  onOpenChange,
}: SupplierEditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="md"
        className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
      >
        {supplier && (
          <EditSupplierFormContent
            key={`${supplier.id}-${supplier.status}`}
            supplier={supplier}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
