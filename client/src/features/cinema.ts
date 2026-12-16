import type { Cinema } from "../types/cinemas.types";
const baseUrl = "/api/cinemas";

const cinemaApi = {
    async getAllCinemas(): Promise<Cinema[]> {
        const response = await fetch(baseUrl);

        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch movies.");
        }

        return data.cinemas;
    }
};

export default cinemaApi;