import NavBar from "../components/ui/NavBar";
import SideBar from "../components/ui/SideBar";
import { Outlet } from "react-router";

import "../styles/global.css";

function DashboardLayout() {
    return (
        <div>
            <NavBar />
            <div className="content-container">
                <SideBar />
                <Outlet />
            </div>
        </div>
    )
}

export default DashboardLayout