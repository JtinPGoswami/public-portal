import { useAuth } from '../hooks/useAuth';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();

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
