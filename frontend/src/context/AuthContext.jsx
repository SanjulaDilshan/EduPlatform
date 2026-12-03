import React, {
    createContext,
    useContext,
    useState
} from "react";

import api from "../api";

const AuthContext = createContext(null);

function readStoredUser() {
    try {
        const savedUser = sessionStorage.getItem("user");
        if (!savedUser || savedUser === "undefined" || savedUser === "null") {
            return null;
        }
        return JSON.parse(savedUser);
    } catch {
        sessionStorage.removeItem("user");
        return null;
    }
}

function readStoredToken() {
    const savedToken = sessionStorage.getItem("token");
    if (!savedToken || savedToken === "undefined" || savedToken === "null") {
        sessionStorage.removeItem("token");
        return null;
    }
    return savedToken;
}

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(readStoredUser);
    const [token, setToken] = useState(readStoredToken);

    // Save authenticated user
    const saveSession = (data) => {
        if (!data?.token || !data?.user) {
            return;
        }

        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

        setToken(data.token);
        setUser(data.user);
    };

    // Register new user
    const register = async (userData) => {
        const response = await api.post(
            "/auth/register",
            userData
        );

        saveSession(response.data);

        return response.data;
    };

    // Login existing user
    const login = async (credentials) => {
        const response = await api.post(
            "/auth/login",
            credentials
        );

        saveSession(response.data);

        return response.data;
    };

    // Logout user
    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!token && !!user,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook
// oxlint-disable-next-line react/only-export-components
export const useAuth = () => {
    return useContext(AuthContext);
};
