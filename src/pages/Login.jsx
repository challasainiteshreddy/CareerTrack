import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");

    const { addNotification } = useNotifications();
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setValidationError("");
        const cleanEmail = email.trim();
        if (!cleanEmail) {
            setValidationError("Email is required.");
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(cleanEmail)) {
            setValidationError("Please enter a valid email address.");
            return;
        }
        if (!password.trim()) {
            setValidationError("Password is required.");
            return;
        }

        try {
            await login(cleanEmail, password);

            await addNotification(
                "Welcome to CareerTrack!",
                "success",
                "/dashboard"
            );

            navigate("/dashboard");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        }
    };

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleLogin} noValidate>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br />
                <br />

                {validationError && (
                    <p style={{ color: "red" }}>
                        {validationError}
                    </p>
                )}

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p>
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                    >
                        Register here
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Login;
