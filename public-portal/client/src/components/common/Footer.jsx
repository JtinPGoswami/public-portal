
const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white py-5">
            <p className="text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Public Portal. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;
