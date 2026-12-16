import type { Movie } from "../types/movies.types";

const baseUrl = "/api/movies";

interface ApiResponse {
    message: string;
}

interface GetMovieResponse {
    movie: Movie;
    message?: string;
}

interface GetMoviesResponse {
    movies: Movie[];
    message?: string;
}

const moviesApi = {
    async getAllMovies(): Promise<Movie[]> {
        const response = await fetch(baseUrl);

        const data: GetMoviesResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }        

        return data.movies;
    },

    async getMovieById(id: number): Promise<Movie> {
        const response = await fetch(`${baseUrl}/${id}`);

        const data: GetMovieResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data.movie;
    },

    async createMovie(movie: Omit<Movie, "id">): Promise<GetMovieResponse> {
        const response = await fetch(`${baseUrl}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(movie)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;
    },

    async editMovie(id: number, movie: Omit<Movie, "id">): Promise<GetMovieResponse> {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: "PUT",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(movie)
        });

        const data: GetMovieResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;
    },

    async deleteMovie(id: number): Promise<string> {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: "DELETE",
        });

        const data: ApiResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data.message;
    }
};

export default moviesApi;