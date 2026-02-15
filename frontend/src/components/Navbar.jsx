import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-brand-light/95 backdrop-blur-md border-b border-brand-green/10 shadow-sm">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-brand-green tracking-wide">UniHostel</Link>
                <div className="hidden md:flex space-x-8 items-center">
                    <Link to="/" className="text-gray-600 hover:text-brand-green font-medium transition duration-300">Home</Link>
                    <Link to="/hostels" className="text-gray-600 hover:text-brand-green font-medium transition duration-300">Hostels</Link>
                    <Link to="/about" className="text-gray-600 hover:text-brand-green font-medium transition duration-300">About Us</Link>
                    <Link to="/contact" className="text-gray-600 hover:text-brand-green font-medium transition duration-300">Contact</Link>
                </div>
                <div className="flex space-x-4">
                    <Link to="/login-selection" className="px-5 py-2.5 bg-brand-green text-white rounded-full hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/30 font-medium">Login</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
