import type { Role, Permission } from "../config/permissions";
import { permissions } from "../config/permissions";

export function hasPermission(role: Role | undefined, permission: Permission): boolean {
    if (!role) {
        return false;
    }
    
    return permissions[role].includes(permission);
}