import { useEffect, useState } from 'react';
import { AuthContext } from '../hooks/useAuth';
import { getCurrentUser, loginUser } from '../api/authApi';

export default function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [user, setUser] = useState(null);

    function logout() {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    }

    async function login(credentials) {
        const session = await loginUser(credentials);
        localStorage.setItem('token', session.token);
        setToken(session.token);
        setUser(session.user);
    }

    useEffect(() => {
        if (!token || user) return;
        let active = true;
        getCurrentUser().then(({ user }) => {
            if (active) setUser(user);
        }).catch(() => {
            if (active) logout();
        });
        return () => { active = false; };
    }, [token, user]);

    return (
        <AuthContext.Provider value={{ user, loading: Boolean(token && !user), login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
