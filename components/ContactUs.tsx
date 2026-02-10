import React, { useState } from 'react';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-8">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-gold-500 mb-6">Get in Touch</h2>
            <p className="text-gray-400 mb-8">
              Have a question or feedback? We'd love to hear from you. Fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <a href="mailto:support@intshebe.co.za" className="text-gold-500 hover:text-gold-400">
                  support@intshebe.co.za
                </a>
              </div>

              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                <a href="tel:+27123456789" className="text-gold-500 hover:text-gold-400">
                  +27 12 345 6789
                </a>
                <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9AM-5PM SAST</p>
              </div>

              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Address</h3>
                <p className="text-gray-400">
                  123 Grooming Street<br />
                  Johannesburg, 2000<br />
                  South Africa
                </p>
              </div>

              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-gold-500 hover:text-gold-400">Instagram</a>
                  <a href="#" className="text-gold-500 hover:text-gold-400">Facebook</a>
                  <a href="#" className="text-gold-500 hover:text-gold-400">Twitter</a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-dark-800 p-8 rounded-lg">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="">Select a subject</option>
                    <option value="product">Product Inquiry</option>
                    <option value="order">Order Status</option>
                    <option value="return">Returns & Exchanges</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                {submitted && (
                  <div className="bg-green-900/20 border border-green-500 text-green-500 px-4 py-3 rounded-lg">
                    Thank you! We'll get back to you soon.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gold-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
