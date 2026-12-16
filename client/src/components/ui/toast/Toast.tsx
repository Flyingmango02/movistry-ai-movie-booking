import { useEffect } from "react";
import "./toast.css";

type ToastType = "success" | "error"

export interface ToastData {
    message: string | null;
    type: ToastType;
}

interface ToastProps {
    message: string | null;
    type?: ToastType;
    onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => clearTimeout(timer);
    }, [message]);

    return (
        <div className={`toast-container toast-${type}`}>
            <div className="toast-content">
                <div className="icon"></div>
                <div className="message-container">
                    <strong className="status">
                        {type === "success" ? "Success" : "Error"}
                    </strong>
                    <p>{message}</p>
                </div>
                <div className="close" onClick={onClose}>
                    <p>X</p>
                </div>
            </div>

            <div className={`toast-loading ${type}`}>
                <div className="toast-loading-progress"></div>
            </div>
        </div>
    )
}

export default Toast;