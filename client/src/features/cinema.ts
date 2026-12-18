import type { Cinema } from "../types/cinemas.types";
import type { Halls } from "../types/halls.types";

const baseUrl = "/api/cinemas";

interface newCinemaResponse {
    message: string;
    cinema: Cinema;
}

const cinemaApi = {
    async getAllCinemas(): Promise<Cinema[]> {
        const response = await fetch(baseUrl);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch movies.");
        }

        return data.cinemas;
    },

    async getHallsByCinema(cinemaId: number): Promise<Halls[]> {
        const response = await fetch(`${baseUrl}/${cinemaId}/halls`);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `Failed to fetch halls for cinema Id ${cinemaId}.`);
        }

        return data.halls;
    },

    async createCinema(cinema: Omit<Cinema, "id">): Promise<newCinemaResponse> {
        const response = await fetch(`${baseUrl}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({cinema})
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create cinema.");
        }

        return data;
    }
};

export default cinemaApi;