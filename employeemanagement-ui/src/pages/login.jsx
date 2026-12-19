import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import apiClient from "../api/apiClient";
import { AuthContext } from "../context/authContext";

export default function Login() {
    const { login } = useContext(AuthContext);
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await apiClient.post("/auth/login", { identifier, password });
            login(res.data.token); // store token and redirect
        } catch {
            alert('login Failed');
        }
    };

    return (
        <main className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Welcome back</h1>
                <p className="auth-description">Sign in to your employee management account.</p>
                <div className="auth-fields">
                    <label className="auth-field">
                        Email or username
                        <input
                            type="text"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            placeholder="Enter your email or username"
                            autoComplete="username"
                            required
                        />
                    </label>
                    <label className="auth-field">
                        Password
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />
                    </label>
                    <button className="auth-submit" type="submit">Sign in</button>
                </div>
                <p className="auth-footer">
                    Don&apos;t have an account? <Link className="auth-link" to="/signup">Create one</Link>
                </p>
            </form>
        </main>
    );
}