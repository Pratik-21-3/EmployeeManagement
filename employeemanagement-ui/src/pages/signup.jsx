import { useState, useContext } from "react";       
import { Link } from "react-router-dom";
import apiClient from "../api/apiClient";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiClient.post("/auth/signup", formData);
            const res = await apiClient.post("/auth/login", {
                identifier: formData.email,
                password: formData.password,
            });
            login(res.data.token); // store token and redirect
        } catch (err) {
            console.error(err.response?.data?.message || err.message);
            alert('Signup Failed');
        }
    };
    return (
        <main className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Create your account</h1>
                <p className="auth-description">Get started with employee management.</p>
                <div className="auth-fields">
                    <label className="auth-field">
                        Username
                        <input
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Choose a username"
                            autoComplete="username"
                            required
                        />
                    </label>
                    <label className="auth-field">
                        Email
                        <input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </label>
                    <label className="auth-field">
                        Password
                        <input
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            autoComplete="new-password"
                            required
                        />
                    </label>
                    <button className="auth-submit" type="submit">Create account</button>
                </div>
                <p className="auth-footer">
                    Already have an account? <Link className="auth-link" to="/login">Sign in</Link>
                </p>
            </form>
        </main>
    );
}