import type { Role, Permission } from "../../config/permissions";
import type { ReactNode } from "react";
import { hasPermission } from "../../utils/hasPermission";

interface CanProps {
    role: Role | undefined;
    permission: Permission;
    children: ReactNode;
}

function Can({ role, permission, children }: CanProps) {
    return (hasPermission(role, permission) ? children : null);
}

export default Can;