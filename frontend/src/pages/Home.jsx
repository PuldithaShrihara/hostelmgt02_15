import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-brand-dark to-brand-green text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                        Safe. Comfortable. <br /> <span className="text-brand-accent">Smart Living.</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 text-brand-light font-light max-w-2xl mx-auto">
                        Join the best university hostel community. Experience premium living with state-of-the-art facilities.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
                        <Link to="/register" className="bg-white text-brand-dark px-10 py-4 rounded-full font-bold hover:bg-brand-light transition duration-300 shadow-lg transform hover:-translate-y-1">Apply Now</Link>
                        <Link to="/login" className="bg-brand-accent/20 backdrop-blur-sm border border-brand-accent text-white px-10 py-4 rounded-full font-bold hover:bg-brand-accent hover:border-transparent transition duration-300 shadow-lg transform hover:-translate-y-1">Student Login</Link>
                    </div>
                </div>
            </section>

            {/* Quick Overview */}
            <section className="py-20 container mx-auto px-6 -mt-20 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                    <div className="p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 border-b-4 border-brand-green">
                        <h3 className="text-5xl font-bold text-brand-green mb-2">5+</h3>
                        <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">Total Hostels</p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 border-b-4 border-brand-green">
                        <h3 className="text-5xl font-bold text-brand-green mb-2">500+</h3>
                        <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">Total Rooms</p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 border-b-4 border-brand-green">
                        <h3 className="text-5xl font-bold text-brand-green mb-2">24/7</h3>
                        <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">Security</p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 border-b-4 border-brand-green">
                        <h3 className="text-5xl font-bold text-brand-green mb-2">2000+</h3>
                        <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">Happy Students</p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-brand-light/30 py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Features</span>
                        <h2 className="text-4xl font-bold text-brand-dark mt-2">Why Choose UniHostel?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 group">
                            <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:bg-brand-green group-hover:text-white transition duration-300">🛡️</div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">Secure Environment</h3>
                            <p className="text-gray-600 leading-relaxed">24/7 CCTV surveillance and security guards to ensure student safety at all times.</p>
                        </div>
                        <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 group">
                            <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:bg-brand-green group-hover:text-white transition duration-300">💳</div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">Online Fee Payment</h3>
                            <p className="text-gray-600 leading-relaxed">Hassle-free online payment system for hostel fees and mess charges from anywhere.</p>
                        </div>
                        <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 group">
                            <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:bg-brand-green group-hover:text-white transition duration-300">🔧</div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">Maintenance Tracking</h3>
                            <p className="text-gray-600 leading-relaxed">Quickly report and track maintenance issues directly from your dashboard.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Testimonials</span>
                    <h2 className="text-4xl font-bold text-brand-dark mt-2">What Our Students Say</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
                        <div className="text-brand-green text-4xl font-serif absolute top-6 right-6">"</div>
                        <p className="text-gray-600 mb-6 italic relative z-10">The best hostel experience I've ever had. Safe, clean, and the staff is very helpful.</p>
                        <div className="flex items-center mt-auto">
                            <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 overflow-hidden border-2 border-brand-green/30">
                                <img src="https://ui-avatars.com/api/?name=Sarah+Williams&background=059669&color=fff" alt="Sarah" />
                            </div>
                            <div>
                                <p className="font-bold text-brand-dark">Sarah Williams</p>
                                <p className="text-sm text-gray-500">2nd Year, Computer Science</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
                        <div className="text-brand-green text-4xl font-serif absolute top-6 right-6">"</div>
                        <p className="text-gray-600 mb-6 italic relative z-10">I love the online fee payment system. It saves so much time! The rooms are also very spacious.</p>
                        <div className="flex items-center mt-auto">
                            <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 overflow-hidden border-2 border-brand-green/30">
                                <img src="https://ui-avatars.com/api/?name=James+Anderson&background=059669&color=fff" alt="James" />
                            </div>
                            <div>
                                <p className="font-bold text-brand-dark">James Anderson</p>
                                <p className="text-sm text-gray-500">3rd Year, Engineering</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
                        <div className="text-brand-green text-4xl font-serif absolute top-6 right-6">"</div>
                        <p className="text-gray-600 mb-6 italic relative z-10">Security is top-notch. My parents are stress-free knowing I live here. Highly recommended!</p>
                        <div className="flex items-center mt-auto">
                            <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 overflow-hidden border-2 border-brand-green/30">
                                <img src="https://ui-avatars.com/api/?name=Emily+Davis&background=059669&color=fff" alt="Emily" />
                            </div>
                            <div>
                                <p className="font-bold text-brand-dark">Emily Davis</p>
                                <p className="text-sm text-gray-500">1st Year, Medicine</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-brand-dark text-white py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-green/10"></div>
                <div className="relative z-10 container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-6">Ready to join us?</h2>
                    <p className="text-xl mb-10 text-brand-light/80 max-w-2xl mx-auto">Experience the best hostel life with smart facilities, comfortable rooms, and a vibrant community.</p>
                    <Link to="/register" className="bg-brand-accent text-white px-10 py-4 rounded-full font-bold hover:bg-brand-green transition duration-300 shadow-xl shadow-brand-accent/30 transform hover:-translate-y-1 inline-block">Join 2000+ Students Living Smart</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
