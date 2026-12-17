export type Permission = 
    | "movie:create"
    | "movie:update"
    | "movie:delete"
    | "customer:view"
    | "customer:create"
    | "cinema:create"
    | "hall:view";

export type Role = "Admin" | "Customer";

export const permissions: Record<Role, Permission[]> = {
    Admin: [
        "movie:create",
        "movie:update",
        "movie:delete",
        "customer:view",
        "customer:create",
        "cinema:create",
        "hall:view"
    ],

    Customer: [
    ]
};