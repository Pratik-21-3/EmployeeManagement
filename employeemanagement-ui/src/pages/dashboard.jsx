import { useContext } from "react";
import { AuthContext } from "../context/authContext";

export default function Dashboard() {
    const { logout } = useContext(AuthContext);

    return (
        <div>
            <h2>Dashboard</h2>
            <button type="button" onClick={logout}>Logout</button>
        </div>
    );
}

