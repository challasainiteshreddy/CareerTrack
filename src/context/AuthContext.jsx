import { createContext, useContext, useState } from "react";
import {
    loginUser,
    registerUser
} from "../services/authService";

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const [token, setToken] = useState(
        localStorage.getItem("token") || null
    );

    const [loading, setLoading] = useState(false);

    const isLoggedIn = !!token;

    const login = async (email, password) => {
        try {
            setLoading(true);

            const response = await loginUser({
                email,
                password
            });

            setUser(response.user);
            setToken(response.token);
            localStorage.setItem("user", JSON.stringify(response.user));
            localStorage.setItem("token", response.token);
            return response;

        } finally {
            setLoading(false);
        }
    };

    const register = async (name, email, password) => {
        try {
            setLoading(true);

            const response = await registerUser({
                name,
                email,
                password
            });

            return response;

        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setUser(null);
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoggedIn,
                loading,
                login,
                logout,
                register
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

export default AuthProvider;
