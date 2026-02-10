import React from 'react';

const Support: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-8">Customer Support</h1>
        
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">We're Here to Help</h2>
            <p className="leading-relaxed">
              At Intshebe Grooming, your satisfaction is our priority. Whether you have questions about our products, 
              need grooming advice, or require assistance with your order, our dedicated support team is ready to assist you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">How to Reach Us</h2>
            <div className="space-y-4">
              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">Email Support</h3>
                <p className="text-gray-400 mb-2">For general inquiries and product questions:</p>
                <a href="mailto:support@intshebe.co.za" className="text-gold-500 hover:text-gold-400">
                  support@intshebe.co.za
                </a>
                <p className="text-sm text-gray-500 mt-2">Response time: Within 24 hours</p>
              </div>

              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">WhatsApp</h3>
                <p className="text-gray-400 mb-2">Quick questions? Message us:</p>
                <a href="https://wa.me/27123456789" className="text-gold-500 hover:text-gold-400">
                  +27 12 345 6789
                </a>
                <p className="text-sm text-gray-500 mt-2">Available: Mon-Fri, 9AM-5PM SAST</p>
              </div>

              <div className="bg-dark-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">Social Media</h3>
                <p className="text-gray-400 mb-2">Connect with us on social platforms:</p>
                <div className="flex gap-4">
                  <a href="#" className="text-gold-500 hover:text-gold-400">Instagram</a>
                  <a href="#" className="text-gold-500 hover:text-gold-400">Facebook</a>
                  <a href="#" className="text-gold-500 hover:text-gold-400">Twitter</a>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">What We Can Help With</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              <li>Product recommendations and usage guidance</li>
              <li>Order status and tracking information</li>
              <li>Returns and exchanges</li>
              <li>Payment and billing questions</li>
              <li>Shipping and delivery inquiries</li>
              <li>Account management</li>
              <li>Wholesale and bulk order requests</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Grooming Consultation</h2>
            <p className="leading-relaxed">
              Not sure which product is right for your beard type? Our grooming experts offer free consultations 
              to help you choose the perfect products for your grooming routine. Contact us to schedule a consultation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Support;
