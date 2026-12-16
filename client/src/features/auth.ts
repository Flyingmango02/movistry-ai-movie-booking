import type { AuthUser, RegisterRequest } from "../types/auth.types";

const baseUrl = "/api/auth";

interface LoginResponse {
    user: AuthUser;
    message: string;
}

export const authApi = {
    async login(email: string, password: string): Promise<LoginResponse> {
        const response = await fetch(`${baseUrl}/login`, {
            method: "POST",
            credentials: "include",
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        return data;
    },

    async register(registerData: RegisterRequest) {
        const response = await fetch(`${baseUrl}/register`, {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify(registerData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to register.");
        }

        return data;
    },

    async me(): Promise<AuthUser | null> {
        const response = await fetch(`${baseUrl}/me`, {
            credentials: "include"
        });

        if (response.status === 401) {
            return null;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch user.");
        }

        return data.user;
    }
}