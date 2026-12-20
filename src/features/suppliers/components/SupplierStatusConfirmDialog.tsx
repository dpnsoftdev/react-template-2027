import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface SupplierStatusConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "deactivate" | "reactivate";
  supplierName: string;
  sapVendorId: string;
  externalUserCount: number;
  isPending?: boolean;
  onConfirm: () => void;
}

export function SupplierStatusConfirmDialog({
  open,
  onOpenChange,
  mode,
  supplierName,
  sapVendorId,
  externalUserCount,
  isPending = false,
  onConfirm,
}: SupplierStatusConfirmDialogProps) {
  const [confirmValue, setConfirmValue] = useState("");

  const isDeactivate = mode === "deactivate";
  const isConfirmed = confirmValue.trim() === sapVendorId;

  const title = isDeactivate
    ? "Deactivate supplier organization"
    : "Reactivate supplier organization";

  const userCountLabel =
    externalUserCount === 1
      ? "1 external user"
      : `All ${externalUserCount} external users`;

  const description = isDeactivate
    ? `${userCountLabel} will lose access to SOTD. Purchase orders and milestone history will be retained. You can reactivate the organization later.`
    : `${userCountLabel} will regain access to SOTD. Purchase orders and milestone history remain preserved. You can deactivate the organization later.`;

  const confirmLabel = isDeactivate ? "Deactivate" : "Reactivate";

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setConfirmValue("");
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        size="md"
        className="gap-0 overflow-hidden p-0 sm:max-w-md"
      >
        <DialogHeader className="border-b border-border px-6 py-4">
          <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 px-6 py-5">
          <p className="text-sm font-semibold text-foreground">
            {supplierName}
          </p>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="space-y-1.5">
            <Label
              htmlFor="confirm-supplier-code"
              className="text-xs font-medium text-foreground"
            >
              Type {sapVendorId} to confirm
            </Label>
            <Input
              id="confirm-supplier-code"
              value={confirmValue}
              onChange={(event) => setConfirmValue(event.target.value)}
              placeholder={sapVendorId}
              autoComplete="off"
              disabled={isPending}
            />
          </div>
        </div>

        <DialogFooter className="border-t border-border px-6 py-3.5 sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant={isDeactivate ? "destructive" : "default"}
            disabled={!isConfirmed || isPending}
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
