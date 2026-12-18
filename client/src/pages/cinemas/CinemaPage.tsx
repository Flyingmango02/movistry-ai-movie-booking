import { useEffect, useState } from "react";
import Can from "../../components/auth/Can";
import { useAuth } from "../../context/AuthContext";
import type { Cinema } from "../../types/cinemas.types";
import Toast from "../../components/ui/toast/Toast";
import type { ToastData } from "../../components/ui/toast/Toast";
import cinemaApi from "../../features/cinema";
import { Link } from "react-router";
import "../../styles/form.css";

function CinemaPage() {
    const { user } = useAuth();
    const [cinemas, setCinemas] = useState<Cinema[]>([]);
    const [toast, setToast] = useState<ToastData | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [formData, setFormData] = useState<Omit<Cinema, "id">>({
        name: "",
        city: "",
        state: "",
        address: "",
        status: "Active"
    });

    useEffect(() => {
        const getCinemas = async () => {
            try {
                setLoading(true);
                const data = await cinemaApi.getAllCinemas();

                setCinemas(data);
            } catch (err: unknown) {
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
            } finally {
                setLoading(false);
            }
        }

        getCinemas();

    }, []);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        setLoading(true);
        e.preventDefault();
        try {
            const data = await cinemaApi.createCinema(formData);

            setCinemas((prev) => [
                ...prev,
                data.cinema
            ]);

            setToast({
                message: data.message,
                type: "success"
            });
        } catch (err: unknown) {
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
        } finally {
            setLoading(false);
            setShowForm(false);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    if (isLoading) {
        return <p>Loading Cinemas...</p>
    }

    return (
        <div className="cinema-container">
            <h1>Welcome to the cinema page</h1>
            <Can role={user?.role} permission="cinema:create"><button onClick={() => setShowForm(true)}>Create Cinema</button></Can>

            {cinemas.length > 0 ? (
                <ul>
                    {cinemas.map((cinema) => (
                        <li key={cinema.id}>
                            <Link to="">{cinema.name}</Link>
                            <Can role={user?.role} permission={"hall:view"}><button><Link to={`${cinema.id}/halls/manage`}>Manage</Link></button></Can>
                        </li>
                    ))}
                </ul>
            ) : "No cinemas found."}

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {showForm && (
                <div className="form-overlay">
                    <div className="form-container">
                        <button onClick={() => setShowForm(false)}>X</button>
                        <form onSubmit={handleSubmit}>
                            <h2>Create Cinema</h2>
                            <label>Cinema Name:</label>
                            <input type="text" name="name" placeholder="Cinema name..." onChange={handleChange} required />
                            <label>City:</label>
                            <input type="text" name="city" placeholder="City..." onChange={handleChange} required />
                            <label>State:</label>
                            <input type="text" name="state" placeholder="State..." onChange={handleChange} required />
                            <label>Address:</label>
                            <input type="text" name="address" placeholder="address" onChange={handleChange} required />

                            <button type="submit">Create</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CinemaPage;