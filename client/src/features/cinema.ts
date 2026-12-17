import type { Cinema } from "../types/cinemas.types";
import type { Halls } from "../types/halls.types";

const baseUrl = "/api/cinemas";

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
    }
};

export default cinemaApi;