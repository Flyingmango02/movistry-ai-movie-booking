import { useEffect, useState } from "react";
import type { Movie } from "../../types/movies.types";
import "../../styles/form.css";

interface MovieFormProps {
    movie: Movie | null;
    onSubmit: (movie: Omit<Movie, "id">) => void;
    onClose: () => void;
}

function MovieForm({ movie, onSubmit, onClose }: MovieFormProps) {
    const emptyForm = {
        title: "",
        genre: "",
        duration: "",
        price: "",
        release_date: "",
        status: ""
    }
    const [formData, setFormData] = useState(emptyForm);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            duration: Number(formData.duration),
            price: Number(formData.price)
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    useEffect(() => {
        if (movie) {
            setFormData({
                ...movie,
                duration: String(movie.duration),
                price: String(movie.price)
            });
        }
    }, [movie]);

    return (
        <div className="form-overlay">
            <div className="form-container">
                <button onClick={onClose}>X</button>

                <h2>{movie ? "Edit" : "Create"} Movie</h2>
                <form onSubmit={handleSubmit}>
                    <label>Title:</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required />

                    <label>Genre:</label>
                    <input type="text" name="genre" value={formData.genre} onChange={handleChange} required />

                    <label>Duration:</label>
                    <input type="text" name="duration" value={formData.duration} onChange={handleChange} required />

                    <label>Price:</label>
                    <input type="text" name="price" value={formData.price} onChange={handleChange} required />

                    <label>Release Date:</label>
                    <input type="date" name="release_date" value={formData.release_date} onChange={handleChange} required />

                    <label>Status:</label>
                    <input type="text" name="status" value={formData.status} onChange={handleChange} required />

                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}

export default MovieForm;