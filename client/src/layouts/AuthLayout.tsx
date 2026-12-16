import { Outlet } from "react-router";
import "../styles/global.css";
import "../styles/authLayout.css";

function AuthLayout() {
    return (
        <div className="main-container">
            <Outlet />
        </div>
    )
}

export default AuthLayout;