import { Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store";

export default function AppLayout() {
    const logout = useAuthStore(state => state.logout);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();

        navigate("/login");
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow border-b px-4 sm:px-8 py-3 flex justify-between items-center">
                <h1 className="text-lg sm:text-xl font-bold text-slate-800">Notes App</h1>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition cursor-pointer">
                    Logout
                </button>
            </nav>

            <main className="p-4 sm:p-8">
                <Outlet />
            </main>
        </div>
    )
}