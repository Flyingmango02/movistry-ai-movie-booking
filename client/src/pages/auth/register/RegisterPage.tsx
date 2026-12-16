import { useState } from "react";
import { useNavigate } from "react-router";
import { Toast } from "../../../components/ui/toast/Toast";
import type { ToastData } from "../../../components/ui/toast/Toast";
import { authApi } from "../../../features/auth";
import type { RegisterFormValues } from "../../../types/auth.types";
import { Link } from "react-router";

const emptyRegisterForm: RegisterFormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone_num: ""
};

function RegisterPage() {
    const [formData, setFormData] = useState<RegisterFormValues>(emptyRegisterForm);
    const [toast, setToast] = useState<ToastData | null>(null);

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prevForm) => ({
            ...prevForm,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setToast({
                message: "Passwords do not match.",
                type: "error"
            });

            return;
        }

        try {
            const { confirmPassword, ...registerForm } = formData;

            const data = await authApi.register(registerForm);

            navigate("/auth/login");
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

    return (
        <div className="register-container">
            <form onSubmit={handleSubmit}>
                <h1>Welcome to Register Page</h1>
                <label>Name: </label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />

                <label>Email: </label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="JohnDoe@gmail.com" required />

                <label>Password: </label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter password..." required />

                <label>Confirm Password: </label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm password..." required />

                <label>Phone Number: </label>
                <input type="text" name="phone_num" value={formData.phone_num} onChange={handleChange} placeholder="Enter phone number..." required />

                <button type="submit">Register</button>
            </form>

            <p>Already have an account? Login <Link to="/auth/login">here</Link></p>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default RegisterPage;