
const FormCard = ({ title, description, children }) => {
    return (
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
            <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    {title}
                </h1>

                {description && (
                    <p className="mt-2 text-sm text-gray-500">
                        {description}
                    </p>
                )}
            </div>

            {children}
        </div>
    );
};

export default FormCard;
