import type { Customers } from "../types/customers.types"

const baseUrl = "/api/customers";

interface GetCustomersResponse {
    customers: Customers[];
    message?: string;
}

interface GetCustomerResponse {
    customer: Customers;
    message?: string;
}

interface ApiResponse {
    message: string;
}

const customersApi = {
    async getAllCustomers(): Promise<Customers[]> {
        const response = await fetch(baseUrl);

        const data: GetCustomersResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data.customers;
    },

    async getCustomerById(id: number): Promise<Customers>{
        const response = await fetch(`${baseUrl}/${id}`);

        const data: GetCustomerResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data.customer;
    },

    async createCustomer(customer: Omit<Customers, "id">): Promise<GetCustomerResponse> {
        const response = await fetch(`${baseUrl}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({customer})
        });

        const data: GetCustomerResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create customer.");
        }

        return data;
    },

    async deleteCustomer(id: number): Promise<string> {
        console.log(id);
        const response = await fetch(`${baseUrl}/${id}`, {
            method: "DELETE"
        });

        const data: ApiResponse = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || "Failed to delete customer.");
        }

        return data.message;
    },

    async editCustomer(id: number, customer: Omit<Customers, "id">): Promise<GetCustomerResponse> {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({customer})
        });

        const data: GetCustomerResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to edit customer.");
        }

        return data;
    }
};

export default customersApi;