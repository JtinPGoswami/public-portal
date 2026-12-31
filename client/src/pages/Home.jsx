
import { useOutletContext } from 'react-router-dom';

import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const Home = () => {
    const { user } = useOutletContext();

    return (
        <div className="flex min-h-screen flex-col bg-gray-50">
           <Navbar user={user} />

            <main className="flex flex-1 items-center justify-center px-4 py-12">
                <div className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome, {user.name}!
                    </h1>

                    <p className="mt-3 text-gray-600">
                        You have successfully accessed the protected home page.
                    </p>

                    <div className="mt-6 rounded-lg bg-blue-50 p-4 text-left">
                        <p><strong>Email:</strong> {user.email}</p>
                        <p className="mt-2"><strong>Country:</strong> {user.country}</p>
                        <p className="mt-2"><strong>Role:</strong> {user.role}</p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
