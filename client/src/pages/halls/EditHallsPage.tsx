import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Toast from "../../components/ui/toast/Toast";
import type { ToastData } from "../../components/ui/toast/Toast";
import cinemaApi from "../../features/cinema";
import type { Halls } from "../../types/halls.types";

function EditHallsPage() {
    const { cinemaId } = useParams();
    const [halls, setHalls] = useState<Halls[]>([]);
    const [toast, setToast] = useState<ToastData | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const getHallsByCinema = async () => {
            try {
                setLoading(true);
                const data = await cinemaApi.getHallsByCinema(Number(cinemaId));

                setHalls(data);
            } catch (err: unknown) {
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
        };

        getHallsByCinema();
    }, []);

    if (isLoading) {
        return <p>Loading halls...</p>
    }

    return (
        <div>
            <h1>All Halls for Cinema ID: {cinemaId}</h1>

            {halls.length > 0 ?
                halls.map((hall) => (
                    <ul key={hall.id}>
                        <li>Hall Number: {hall.hall_num}</li>
                        <li>Hall Type: {hall.hall_type}</li>
                        <li>Capacity: {hall.capacity}</li>
                        <li>Status: {hall.status}</li>
                    </ul>
                )) : "No halls available."}

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>}
        </div>
    )
}

export default EditHallsPage;