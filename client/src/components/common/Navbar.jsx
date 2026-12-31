import { useAuth } from '../../hooks/useAuth';

import { useNavigate } from 'react-router-dom';


const Navbar = ({ user }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                <span className="text-xl font-bold text-blue-600">
                    Public Portal
                </span>

                <div className="flex items-center gap-5">
                    {user && (
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">
                                {user.name}
                            </p>
                            <p className="text-xs capitalize text-gray-500">
                                {user.role}
                            </p>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
