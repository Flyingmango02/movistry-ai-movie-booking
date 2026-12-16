import { NavLink } from "react-router";
import { useAuth } from "../../context/AuthContext";

function SideBar() {
    const { user } = useAuth();
    return (
        <div className="side-bar-nav">
            <nav>
                {(user?.role === "Customer" || user?.role === "Admin") && <NavLink to="/movies">Movies</NavLink>}
                {user?.role === "Admin" && <NavLink to="/customers">Customers</NavLink>}
                <NavLink to="/bookings">Bookings</NavLink>
                {(user?.role === "Customer" || user?.role === "Admin") && <NavLink to="/cinemas">Cinemas</NavLink>}
            </nav>
        </div>
    );
}

export default SideBar