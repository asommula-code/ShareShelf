
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-layout">
                <aside className="auth-aside">
                    <Link to="/login" className="auth-brand" aria-label="ShareShelf">
                        <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                    </Link>
                    <div className="auth-aside-copy">
                        <span className="auth-eyebrow">A LITTLE MORE SHARING</span>
                        <h2>Good things<br />are better shared.</h2>
                        <p>Find the useful things already close to home.</p>
                    </div>
                    <span className="auth-aside-note">Made for your community.</span>
                </aside>

                <form className="auth-card" onSubmit={handleSubmit}>
                    <span className="auth-eyebrow">WELCOME BACK</span>
                    <h1>Good to see you.</h1>
                    <p className="auth-intro">Log in to continue sharing with your community.</p>

                    {error && <div className="error-message">{error}</div>}

                    <label htmlFor="login-email">Email address</label>
                    <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Log In"}
                    </button>

                    <p className="auth-footer">
                        New to ShareShelf? <Link to="/register">Create an account</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
