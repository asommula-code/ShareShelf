
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import "./Auth.css";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        location: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(
                formData.name,
                formData.email,
                formData.password,
                formData.location
            );

            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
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
                        <span className="auth-eyebrow">SHARE WHAT YOU HAVE</span>
                        <h2>Make room<br />for more good.</h2>
                        <p>Pass useful things along and help your neighborhood thrive.</p>
                    </div>
                    <span className="auth-aside-note">Made for your community.</span>
                </aside>

                <form className="auth-card" onSubmit={handleSubmit}>
                    <span className="auth-eyebrow">JOIN YOUR COMMUNITY</span>
                    <h1>Start sharing.</h1>
                    <p className="auth-intro">Create your account to find and share useful things nearby.</p>

                    {error && <div className="error-message">{error}</div>}

                    <label htmlFor="register-name">Full name</label>
                    <input
                        id="register-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="register-email">Email address</label>
                    <input
                        id="register-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="At least 6 characters"
                        minLength={6}
                        autoComplete="new-password"
                        required
                    />

                    <label htmlFor="register-location">Location / Community</label>
                    <input
                        id="register-location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="City or neighborhood"
                        autoComplete="address-level2"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                    <p className="auth-footer">
                        Already part of ShareShelf? <Link to="/login">Log in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Register;
