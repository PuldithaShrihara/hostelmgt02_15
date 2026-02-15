const About = () => {
    return (
        <div className="container mx-auto px-6 py-12 pt-28 bg-gray-50 min-h-screen">
            <div className="bg-white p-12 rounded-3xl shadow-xl mb-16 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light rounded-bl-full opacity-50 -mr-16 -mt-16"></div>
                <h1 className="text-4xl font-bold mb-8 text-center text-brand-dark relative z-10">About UniHostel</h1>
                <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto text-center relative z-10">
                    UniHostel was developed to provide a seamless, secure, and comfortable living experience
                    for university students. Our mission is to bridge the gap between traditional hostel management
                    and modern technology, ensuring transparency and efficiency in every aspect of hostel life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
                    <div className="bg-brand-light/30 p-8 rounded-2xl border border-brand-green/20">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-4">👁️</div>
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Our Vision</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To create a smart, safe, and student-centric accommodation system that sets the standard
                            for university living globally.
                        </p>
                    </div>
                    <div className="bg-brand-light/30 p-8 rounded-2xl border border-brand-green/20">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl mb-4">🎯</div>
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To empower students with a hassle-free living environment through innovative technology,
                            robust security, and responsive management.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-brand-dark/5 p-12 rounded-3xl">
                <h2 className="text-3xl font-bold mb-12 text-center text-brand-dark">Meet the Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 group">
                        <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-md group-hover:border-brand-green transition duration-300">
                            <img src="https://ui-avatars.com/api/?name=John+Doe&background=059669&color=fff" alt="John Doe" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">John Doe</h3>
                        <p className="text-brand-green font-medium">Project Lead</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 group">
                        <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-md group-hover:border-brand-green transition duration-300">
                            <img src="https://ui-avatars.com/api/?name=Jane+Smith&background=059669&color=fff" alt="Jane Smith" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Jane Smith</h3>
                        <p className="text-brand-green font-medium">Lead Developer</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 group">
                        <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-md group-hover:border-brand-green transition duration-300">
                            <img src="https://ui-avatars.com/api/?name=Mike+Johnson&background=059669&color=fff" alt="Mike Johnson" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Mike Johnson</h3>
                        <p className="text-brand-green font-medium">UI/UX Designer</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
