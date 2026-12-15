
const Button = ({
    children,
    type = 'button',
    variant = 'primary',
    loading = false,
    disabled = false,
    onClick,
    className = ''
}) => {
    const variants = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700',
        secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
        outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50'
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`w-full rounded-lg px-4 py-3 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
        >
            {loading ? 'Please wait...' : children}
        </button>
    );
};

export default Button;
