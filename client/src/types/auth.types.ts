type AllowedRoles = "Admin" | "Customer";

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    phone_num: string;
    role: AllowedRoles;
}

// What the frontend registration form contains
export interface RegisterFormValues {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone_num: string;
}

// What the backend expects
export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    phone_num: string;
}