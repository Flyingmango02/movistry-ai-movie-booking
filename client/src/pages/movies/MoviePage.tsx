import { useState, useEffect } from "react";
import { Link } from "react-router";
import "./moviePage.css";

import moviesApi from "../../features/movies";
import type { Movie } from "../../types/movies.types";
import MovieForm from "../../components/ui/MovieForm";
import Toast from "../../components/ui/toast/Toast";
import type { ToastData } from "../../components/ui/toast/Toast";
import { useAuth } from "../../context/AuthContext";
import Can from "../../components/auth/Can";

function MoviePage() {
    const { user } = useAuth();
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [showForm, setShowForm] = useState<boolean>(false);
    const [toast, setToast] = useState<ToastData | null>(null);

    const handleAdd = () => {
        setShowForm(true);
    };

    const handleSubmit = async (movie: Omit<Movie, "id">) => {
        try {
            const data = await moviesApi.createMovie(movie);

            setMovies([
                ...movies,
                data.movie
            ]);

            setToast({
                message: data.message || "Successfully created movie.",
                type: "success"
            });
            setShowForm(false);
        } catch (err) {
            console.error(err);

            if (err instanceof Error) {
                setToast({
                    message: err.message,
                    type: "error"
                });
            } else {
                setToast({
                    message: "Something went wrong. Please try again.",
                    type: "error"
                });
            }
        }
    };

    useEffect(() => {
        const getAllMovies = async () => {
            try {
                const data = await moviesApi.getAllMovies();

                setMovies(data);
            } catch (err: unknown) {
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

        getAllMovies();
    }, []);

    if (loading) {
        return <p>Loading movies...</p>;
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div className="movie-container">
            <p>{user?.name}</p>
            <Can role={user?.role} permission="movie:create"><button className="createMovieBtn" onClick={handleAdd}>Create</button></Can>
            <div className="movie-grid">
                {movies.map((movie) => (
                    <Link
                        to={`/movies/${movie.id}`}
                        key={movie.id}
                        className="movie-card"
                    >
                        <div className="movie-poster"></div>
                        <div className="movie-details">
                            <ul>
                                <li>{movie.title}</li>
                                <li>{movie.status}</li>
                            </ul>
                        </div>
                    </Link>
                ))}
            </div>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            {showForm && <MovieForm movie={null} onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}
        </div>
    );
}

export default MoviePage;