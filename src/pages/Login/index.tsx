import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store";
import { useState, type FormEvent } from "react";
import { authService } from "../../services/auth.service";


export default function Login() {

    const navigate = useNavigate();

    const login = useAuthStore(
        state => state.login
    );


    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");



    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = await authService.login({
                email,
                password,
            });


            login(data.access_token);


            navigate("/");


        } catch (error) {

            setError("Credenciales inválidas");

            console.log(error);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800  to-slate-700">


            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl"
            >
                <div className="mb-8 text-center">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Welcome
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Sign in to manage your notes
                    </p>

                </div>

                {error && (
                    <div className="bg-red-100 text-red-700  p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <label className="block text-sm font-medium mb-2">
                    Email
                </label>

                <input
                    className="w-full border border-gray-300 rounded-xl
                        px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-slate-500"
                    placeholder="email@example.com"
                    value={email}
                    onChange={
                        e => setEmail(e.target.value)
                    }
                />

                <label className="block text-sm font-medium mb-2">
                    Password
                </label>

                <input
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-slate-500"
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-700 transition disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Login"}
                </button>
            </form>
        </div>

    )

}