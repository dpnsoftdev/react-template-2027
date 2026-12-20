import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface SupplierExternalUserStatusConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "deactivate" | "reactivate";
  fullName: string;
  username: string;
  supplierOrganization: string;
  isPending?: boolean;
  onConfirm: () => void;
}

export function SupplierExternalUserStatusConfirmDialog({
  open,
  onOpenChange,
  mode,
  fullName,
  username,
  supplierOrganization,
  isPending = false,
  onConfirm,
}: SupplierExternalUserStatusConfirmDialogProps) {
  const isDeactivate = mode === "deactivate";

  const title = isDeactivate ? "Deactivate User" : "Reactivate User";
  const description = isDeactivate
    ? "This user will no longer be able to sign in. Their milestone updates remain in the audit history. You can reactivate the user later."
    : "This user will be able to sign in again. Their milestone updates and audit history will be preserved. You can deactivate the user later.";
  const confirmLabel = isDeactivate ? "Deactivate" : "Reactivate";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        size="md"
        className="gap-0 overflow-hidden p-0 sm:max-w-md"
      >
        <DialogHeader className="border-b border-border px-6 py-4">
          <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3 px-6 py-5">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-foreground">{fullName}</p>
            <p className="text-xs text-muted-foreground">
              {username}
              {supplierOrganization ? ` • ${supplierOrganization}` : ""}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <DialogFooter className="border-t border-border px-6 py-3.5 sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant={isDeactivate ? "destructive" : "default"}
            disabled={isPending}
            aria-busy={isPending || undefined}
            onClick={onConfirm}
          >
            {isPending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
