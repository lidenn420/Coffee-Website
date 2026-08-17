import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { friendlyAuthError } from "./Login";

function ForgotPassword() {
    const { resetPassword } = useAuth();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);
        try {
            await resetPassword(email);
            setMessage("Check your inbox for a link to reset your password.");
        } catch (err) {
            setError(friendlyAuthError(err.code));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <Link to="/" className="auth-logo">
                    <h2 className="logo-text">☕️ Coffee</h2>
                </Link>
                <h2 className="section-title">Reset Password</h2>
                <p className="text">Enter your email and we'll send you a link to reset your password.</p>

                {error && <p className="auth-error">{error}</p>}
                {message && <p className="auth-success">{message}</p>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Your email"
                        className="form-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? "Sending…" : "Send reset link"}
                    </button>
                </form>

                <div className="auth-links">
                    <Link to="/login">Back to log in</Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
