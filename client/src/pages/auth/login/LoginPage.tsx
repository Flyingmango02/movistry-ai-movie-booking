import { useState } from "react";
import { authApi } from "../../../features/auth"
import { Toast } from "../../../components/ui/toast/Toast";
import type { ToastData } from "../../../components/ui/toast/Toast";
import "./loginPage.css";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthContext";

function LoginPage() {
    const { setUser } = useAuth();

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [toast, setToast] = useState<ToastData | null>(null);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = await authApi.login(email, password);

            setUser(data.user);

            setToast({
                message: data.message,
                type: "success"
            });

            navigate("/movies");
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
    };

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <div className="login-container">
            <h1>Welcome to Login Page</h1>
            <form onSubmit={handleSubmit}>
                <label>Email: </label>
                <input type="email" placeholder="Example@gmail.com" onChange={(e) => setEmail(e.target.value)} required />
                <label>Password:</label>
                <input type="password" placeholder="Enter your password..." onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? Click <Link to="/auth/register">here</Link></p>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default LoginPage;