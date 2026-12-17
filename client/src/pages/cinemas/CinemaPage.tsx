import { useEffect, useState } from "react";
import Can from "../../components/auth/Can";
import { useAuth } from "../../context/AuthContext";
import type { Cinema } from "../../types/cinemas.types";
import Toast from "../../components/ui/toast/Toast";
import type { ToastData } from "../../components/ui/toast/Toast";
import cinemaApi from "../../features/cinema";
import { Link } from "react-router";

function CinemaPage() {
    const { user } = useAuth();
    const [cinemas, setCinemas] = useState<Cinema[]>([]);
    const [toast, setToast] = useState<ToastData | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);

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

    if (isLoading) {
        return <p>Loading Cinemas...</p>
    }

    return (
        <div className="cinema-container">
            <h1>Welcome to the cinema page</h1>
            <Can role={user?.role} permission="cinema:create"><button>Create Cinema</button></Can>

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
        </div>
    );
}

export default CinemaPage;