
import { useState } from 'react';
import { Link } from 'react-router-dom';

import Input from '../components/common/Input';
import Button from '../components/common/Button';
import FormCard from '../components/common/FormCard';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('Password reset functionality is not available yet.');
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
            <FormCard
                title="Forgot Password?"
                description="Enter your registered email address"
            >
                <form onSubmit={handleSubmit} className="space-y-5">

                    <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />

                    {message && (
                        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                            {message}
                        </p>
                    )}
                    <Button type="submit">
                        Submit
                    </Button>

                    <p className="text-center text-sm text-gray-600">
                        Remember your password?{' '}
                        <Link
                            to="/login"
                            className="font-medium text-blue-600 hover:text-blue-700"
                        >
                            Back to Login
                        </Link>
                    </p>

                </form>
            </FormCard>
        </div>
    );
};

export default ForgotPassword;
