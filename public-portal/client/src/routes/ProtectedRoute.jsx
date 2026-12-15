
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '../api/authApi';

const ProtectedRoute = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const data = await getCurrentUser();
                setUser(data.user);
            } catch (error) {
              console.error(error)
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">Verifying authentication...</p>
            </div>
        );
    }

    return user
        ? <Outlet context={{ user }} />
        : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
