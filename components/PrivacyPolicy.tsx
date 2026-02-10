import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-gray-400 mb-8">Last updated: February 10, 2026</p>
        
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Introduction</h2>
            <p className="leading-relaxed">
              At Intshebe Grooming ("we," "us," or "our"), we respect your privacy and are committed to protecting 
              your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard 
              your information when you visit our website or make a purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Personal Information</h3>
                <p className="text-gray-400 mb-2">When you place an order or create an account, we collect:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-400">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Billing and shipping addresses</li>
                  <li>Payment information (processed securely through our payment providers)</li>
                  <li>Order history and preferences</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Automatically Collected Information</h3>
                <p className="text-gray-400 mb-2">When you visit our website, we automatically collect:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-400">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on site</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">How We Use Your Information</h2>
            <p className="text-gray-400 mb-2">We use your information to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Improve our website and customer service</li>
              <li>Prevent fraud and enhance security</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Information Sharing</h2>
            <p className="text-gray-400 mb-4">
              We do not sell or rent your personal information to third parties. We may share your information with:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Service providers (payment processors, shipping companies)</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners with your explicit consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Cookies and Tracking</h2>
            <p className="text-gray-400 mb-4">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze site 
              traffic, and understand user preferences. You can control cookie settings through your browser.
            </p>
            <p className="text-gray-400">
              Types of cookies we use:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>Essential cookies (required for site functionality)</li>
              <li>Analytics cookies (to understand site usage)</li>
              <li>Marketing cookies (for personalized advertising)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Data Security</h2>
            <p className="text-gray-400">
              We implement appropriate technical and organizational measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
              over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Your Rights</h2>
            <p className="text-gray-400 mb-2">Under POPIA (Protection of Personal Information Act), you have the right to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to processing of your information</li>
              <li>Withdraw consent for marketing communications</li>
              <li>Lodge a complaint with the Information Regulator</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Data Retention</h2>
            <p className="text-gray-400">
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this 
              policy, unless a longer retention period is required by law. Order information is typically retained 
              for 7 years for tax and accounting purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Children's Privacy</h2>
            <p className="text-gray-400">
              Our website is not intended for children under 18 years of age. We do not knowingly collect personal 
              information from children. If you believe we have collected information from a child, please contact us 
              immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Changes to This Policy</h2>
            <p className="text-gray-400">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the 
              new policy on this page and updating the "Last updated" date. We encourage you to review this policy 
              periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Contact Us</h2>
            <p className="text-gray-400 mb-4">
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-dark-800 p-6 rounded-lg">
              <p className="text-white mb-2">Intshebe Grooming</p>
              <p className="text-gray-400">Email: privacy@intshebe.co.za</p>
              <p className="text-gray-400">Phone: +27 12 345 6789</p>
              <p className="text-gray-400">Address: 123 Grooming Street, Johannesburg, 2000, South Africa</p>
            </div>
          </section>

          <section className="bg-dark-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-3">POPIA Compliance</h2>
            <p className="text-gray-400">
              Intshebe Grooming is committed to complying with the Protection of Personal Information Act (POPIA) 
              and respecting your privacy rights. Our Information Officer is available to address any POPIA-related 
              concerns at privacy@intshebe.co.za.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
