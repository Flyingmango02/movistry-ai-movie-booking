export type Permission = 
    | "movie:view"
    | "movie:create"
    | "movie:update"
    | "movie:delete"
    | "customer:view"
    | "customer:create";

export type Role = "Admin" | "Customer";

export const permissions: Record<Role, Permission[]> = {
    Admin: [
        "movie:view",
        "movie:create",
        "movie:update",
        "movie:delete",
        "customer:view",
        "customer:create"
    ],

    Customer: [
        "movie:view",
    ]
};