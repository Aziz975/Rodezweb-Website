
import React, {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";
import {
    loginAdmin,
    logoutAdmin,
    getAdminProfile
} from "../services/AuthService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAdminProfile()
            .then((data) => setAdmin(data.admin))
            .catch(() => setAdmin(null))
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const data = await loginAdmin(email, password);
        setAdmin(data.admin);
        return data;
    };

    const logout = async () => {
        try {
            await logoutAdmin();
        } finally {
            setAdmin(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                admin,
                loading,
                login,
                logout,
                setAdmin
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
