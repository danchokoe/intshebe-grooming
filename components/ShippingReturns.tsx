import React from 'react';

const ShippingReturns: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-8">Shipping & Returns</h1>
        
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Shipping Information</h2>
            
            <div className="bg-dark-800 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">Delivery Options</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gold-500">Standard Delivery (3-5 Business Days)</h4>
                  <p className="text-gray-400">R60 - Available nationwide</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gold-500">Express Delivery (1-2 Business Days)</h4>
                  <p className="text-gray-400">R120 - Major cities only</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gold-500">Free Shipping</h4>
                  <p className="text-gray-400">On orders over R500</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-800 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">Processing Time</h3>
              <p className="text-gray-400">
                Orders are processed within 1-2 business days. You'll receive a confirmation email with tracking 
                information once your order ships.
              </p>
            </div>

            <div className="bg-dark-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-white mb-4">Shipping Locations</h3>
              <p className="text-gray-400 mb-2">We currently ship to:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-400">
                <li>All provinces in South Africa</li>
                <li>Selected SADC countries (contact us for availability)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Returns & Exchanges</h2>
            
            <div className="bg-dark-800 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">30-Day Return Policy</h3>
              <p className="text-gray-400 mb-4">
                We want you to love your Intshebe products. If you're not completely satisfied, you can return 
                unused products within 30 days of delivery for a full refund or exchange.
              </p>
              <h4 className="font-semibold text-white mb-2">Return Conditions:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-400">
                <li>Products must be unused and in original packaging</li>
                <li>Include original receipt or proof of purchase</li>
                <li>Product seals must be intact</li>
                <li>Return shipping costs are covered by customer unless product is defective</li>
              </ul>
            </div>

            <div className="bg-dark-800 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">How to Return</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-400">
                <li>Contact our support team at returns@intshebe.co.za</li>
                <li>Receive your return authorization number (RMA)</li>
                <li>Pack your items securely with the RMA number visible</li>
                <li>Ship to our returns address (provided in RMA email)</li>
                <li>Refund processed within 5-7 business days of receiving your return</li>
              </ol>
            </div>

            <div className="bg-dark-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-white mb-4">Damaged or Defective Products</h3>
              <p className="text-gray-400">
                If you receive a damaged or defective product, contact us immediately at support@intshebe.co.za 
                with photos. We'll arrange a free replacement or full refund, including return shipping costs.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gold-500 mb-4">Refund Policy</h2>
            <p className="text-gray-400 mb-4">
              Refunds are issued to the original payment method within 5-7 business days after we receive and 
              inspect your return. You'll receive an email confirmation once your refund is processed.
            </p>
            <p className="text-sm text-gray-500">
              Note: Depending on your bank or payment provider, it may take an additional 3-5 business days 
              for the refund to appear in your account.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShippingReturns;
