import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [validationError, setValidationError] = useState("");
    const { register, loading } = useAuth();
    const navigate = useNavigate();
    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setValidationError("");
        const cleanName = name.trim();
        const cleanEmail = email.trim();
        if (!cleanName) {
            setValidationError("Name is required.");
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!cleanEmail) {
            setValidationError("Email is required.");
            return;
        }
        if (!emailPattern.test(cleanEmail)) {
            setValidationError("Please enter a valid email address.");
            return;
        }
        if (!password.trim()) {
            setValidationError("Password is required.");
            return;
        }
        if (password.length < 8) {
            setValidationError("Password must contain at least 8 characters.");
            return;
        }
        try {
            await register(cleanName, cleanEmail, password);

            setSuccess("Registration successful! Redirecting to login...");

            navigate("/login");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Registration failed. Please try again."
            );
        }
    };

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleRegister} noValidate>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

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

                {success && (
                    <p style={{ color: "green" }}>
                        {success}
                    </p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>
        </div>
    );
}

export default Register;
