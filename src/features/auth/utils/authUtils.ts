import type {
  Role,
  User,
  WorkspaceRole,
} from "@/features/auth/schemas/authSchemas";

export type DefaultRoleRoute =
  | "/system-admin/supplier-management"
  | "/buyer/overview"
  | "/supplier/overview";

export function isTokenExpired(expiresAt?: number | null): boolean {
  if (expiresAt === undefined || expiresAt === null) {
    return true;
  }
  return Date.now() >= expiresAt;
}

export function hasRole(
  user: User | null,
  allowedRoles: readonly Role[],
): boolean {
  if (!user) {
    return false;
  }
  return allowedRoles.includes(user.role);
}

export function getDefaultRouteByRole(role: Role): DefaultRoleRoute {
  switch (role) {
    case "Buyer":
      return "/buyer/overview";
    case "Supplier":
      return "/supplier/overview";
    case "SystemAdmin":
      return "/system-admin/supplier-management";
  }
}

export function getDefaultWorkspaceByRole(role: Role): WorkspaceRole {
  switch (role) {
    case "SystemAdmin":
      return "SystemAdmin";
    case "Supplier":
      return "Supplier";
    case "Buyer":
      return "Buyer";
  }
}
