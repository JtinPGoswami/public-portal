
import { AlertCircle } from 'lucide-react';

const ErrorBanner = ({ message }) => {
    if (!message) return null;

    return (
        <div
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />

            <p>{message}</p>
        </div>
    );
};

export default ErrorBanner;
