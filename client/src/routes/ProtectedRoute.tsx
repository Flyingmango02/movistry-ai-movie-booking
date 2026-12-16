import { useAuth } from "../context/AuthContext";
import { Outlet, Navigate } from "react-router";

interface ProtectedRouteProp {
    allowedRoles: string[];
}

function ProtectedRoute({ allowedRoles }: ProtectedRouteProp) {
    const { user, loading } = useAuth();

    if (loading) {
        return <p>Loading user...</p>
    }

    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;