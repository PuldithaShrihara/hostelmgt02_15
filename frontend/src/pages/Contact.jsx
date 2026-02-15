import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        const loadingToast = toast.loading('Sending message...');

        emailjs
            .sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, {
                publicKey: 'YOUR_PUBLIC_KEY',
            })
            .then(
                () => {
                    toast.success('Message sent successfully!', { id: loadingToast });
                    setFormData({ name: '', email: '', message: '' });
                },
                (error) => {
                    console.error('FAILED...', error.text);
                    toast.error('Failed to send message. Please try again.', { id: loadingToast });
                },
            );
    };

    return (
        <div className="container mx-auto px-6 py-12 pt-28 bg-gray-50 min-h-screen">
            <div className="text-center mb-16">
                <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Get In Touch</span>
                <h1 className="text-4xl font-bold text-brand-dark mt-2">Contact Us</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Contact Form */}
                <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 order-2 lg:order-1">
                    <h2 className="text-2xl font-bold mb-8 text-gray-800">Send us a Message</h2>
                    <form ref={form} onSubmit={sendEmail} className="space-y-6">
                        <div>
                            <label className="block text-gray-600 font-medium mb-2 text-sm uppercase tracking-wide">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                                required
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-600 font-medium mb-2 text-sm uppercase tracking-wide">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                                required
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-600 font-medium mb-2 text-sm uppercase tracking-wide">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50 resize-none"
                                required
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <button type="submit" className="w-full bg-brand-green text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/20 transform hover:-translate-y-1">
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info & Map */}
                <div className="space-y-8 order-1 lg:order-2">
                    {/* Info Card */}
                    <div className="bg-brand-dark p-10 rounded-3xl shadow-xl text-white relative overflow-hidden">
                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green rounded-full opacity-20 -mr-16 -mt-16 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-accent rounded-full opacity-10 -ml-10 -mb-10 blur-2xl"></div>

                        <h2 className="text-2xl font-bold mb-8 relative z-10">Contact Information</h2>
                        <div className="space-y-8 relative z-10">
                            <div className="flex items-start space-x-6">
                                <span className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 backdrop-blur-sm">📍</span>
                                <div>
                                    <p className="font-semibold text-brand-accent mb-1">Our Location</p>
                                    <p className="text-gray-200 leading-relaxed">123 University Road,<br />Innovation City, ST 54321</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6">
                                <span className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 backdrop-blur-sm">📞</span>
                                <div>
                                    <p className="font-semibold text-brand-accent mb-1">Phone Number</p>
                                    <p className="text-gray-200">+1 (234) 567-890</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6">
                                <span className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 backdrop-blur-sm">✉️</span>
                                <div>
                                    <p className="font-semibold text-brand-accent mb-1">Email Address</p>
                                    <p className="text-gray-200">info@unihostel.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Map Embed */}
                    <div className="h-80 w-full rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="University Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
