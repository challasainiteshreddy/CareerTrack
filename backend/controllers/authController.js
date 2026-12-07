const authService = require("../services/authService");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const user = await authService.registerUser(
            name,
            email,
            password
        );

        res.status(201).json({
            message: "Registration successful",
            user
        });
    } catch (error) {
        if (error.message === "Email already registered") {
            return res.status(409).json({
                message: error.message
            });
        }

        console.error("Registration error:", error.message);

        res.status(500).json({
            message: "Registration failed"
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const result = await authService.loginUser(email, password);

        res.json({
            message: "Login successful",
            ...result
        });
    } catch (error) {
        if (error.message === "Invalid email or password") {
            return res.status(401).json({
                message: error.message
            });
        }

        console.error("Login error:", error.message);

        res.status(500).json({
            message: "Login failed"
        });
    }
};

module.exports = {
    register,
    login
};
