import { useEffect, useState } from "react";
import "./movieDetailsPage.css";

import moviesApi from "../../features/movies";
import type { Movie } from "../../types/movies.types";
import { useNavigate, useParams } from "react-router";
import MovieForm from "../../components/ui/MovieForm";
import { useAuth } from "../../context/AuthContext";
import Can from "../../components/auth/Can";

function MovieDetailsPage() {
    const { id } = useParams<string>();
    const { user } = useAuth();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const [showForm, setShowForm] = useState<boolean>(false);

    const handleEdit = () => {
        setShowForm(true);
    };

    const handleSubmit = async (movie: Omit<Movie, "id">) => {
        try {
            const movieId = Number(id);
            const data = await moviesApi.editMovie(movieId, movie);

            setMovie(data.movie);
            setMessage(data.message ?? "Movie updated successfully!");
            setShowForm(false);
        } catch (err: unknown) {
            console.error(err);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    };

    const navigate = useNavigate();

    const handleDelete = async () => {
        try {
            const movieId = Number(id);
            const data = await moviesApi.deleteMovie(movieId);

            setMessage(data ?? "Successfully deleted movie.");
            navigate("/movies");
        } catch (err) {
            console.error(err);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    };

    useEffect(() => {
        const movieId = Number(id);

        if (!id || !Number.isInteger(movieId) || movieId <= 0) {
            setError("Invalid movie ID.");
            setLoading(false);
            return;
        }

        const getMovie = async () => {
            try {
                setError(null);
                setLoading(true);
                const data = await moviesApi.getMovieById(movieId);

                setMovie(data);
            } catch (err) {
                console.error(err);

                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Something went wrong. Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        getMovie();
    }, [id]);

    if (loading) {
        return <p>Loading movies...</p>;
    }

    if (error) {
        return <p>{error}</p>
    }

    if (message) {
        alert(message);
    }

    return (
        <div className="details-container">
            <h1>Movie Details Page</h1>
            <p>{movie?.title}</p>
            <p>{movie?.genre}</p>
            <p>{movie?.duration}</p>
            <p>{movie?.price}</p>
            <p>{movie?.release_date}</p>
            <p>{movie?.status}</p>

            <Can role={user?.role} permission="movie:update" ><button onClick={handleEdit}>Edit</button></Can>
            <Can role={user?.role} permission="movie:delete" ><button onClick={handleDelete}>Delete</button></Can>

            {showForm && <MovieForm movie={movie} onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}
        </div>
    )
}

export default MovieDetailsPage;