const Footer = () => {
    return (
        <footer className="bg-brand-green text-white py-12 border-t border-white/20">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-brand-accent">UniHostel</h3>
                    <p className="text-gray-300 max-w-xs leading-relaxed">Safe. Comfortable. Smart Living for University Students. Experience the best accommodation services.</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-3">
                        <li><a href="/" className="text-gray-300 hover:text-brand-accent transition duration-300">Home</a></li>
                        <li><a href="/hostels" className="text-gray-300 hover:text-brand-accent transition duration-300">Hostels</a></li>
                        <li><a href="/about" className="text-gray-300 hover:text-brand-accent transition duration-300">About Us</a></li>
                        <li><a href="/contact" className="text-gray-300 hover:text-brand-accent transition duration-300">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                    <div className="space-y-3 text-gray-300">
                        <p>123 University Road, City, Country</p>
                        <p>Email: <span className="text-white">info@unihostel.com</span></p>
                        <p>Phone: <span className="text-white">+1 234 567 890</span></p>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
                &copy; {new Date().getFullYear()} UniHostel. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
