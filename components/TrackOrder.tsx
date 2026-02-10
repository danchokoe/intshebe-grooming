import React, { useState } from 'react';

const TrackOrder: React.FC = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [tracking, setTracking] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (orderNumber && email) {
        // Mock tracking data
        setTracking({
          orderNumber: orderNumber,
          status: 'In Transit',
          estimatedDelivery: 'Feb 14, 2026',
          trackingNumber: 'INT' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          timeline: [
            { status: 'Order Placed', date: 'Feb 10, 2026 10:30 AM', completed: true },
            { status: 'Order Processed', date: 'Feb 10, 2026 2:15 PM', completed: true },
            { status: 'Shipped', date: 'Feb 11, 2026 9:00 AM', completed: true },
            { status: 'In Transit', date: 'Feb 12, 2026 11:45 AM', completed: true },
            { status: 'Out for Delivery', date: 'Pending', completed: false },
            { status: 'Delivered', date: 'Pending', completed: false }
          ]
        });
      } else {
        setError('Please enter both order number and email address.');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-8">Track Your Order</h1>
        
        <div className="bg-dark-800 p-8 rounded-lg mb-8">
          <form onSubmit={handleTrack} className="space-y-6">
            <div>
              <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-300 mb-2">
                Order Number
              </label>
              <input
                type="text"
                id="orderNumber"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="e.g., INT123456"
                className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50"
            >
              {loading ? 'Tracking...' : 'Track Order'}
            </button>
          </form>
        </div>

        {tracking && (
          <div className="space-y-6">
            <div className="bg-dark-800 p-8 rounded-lg">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Order Number</p>
                  <p className="text-xl font-semibold text-white">{tracking.orderNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Tracking Number</p>
                  <p className="text-xl font-semibold text-white">{tracking.trackingNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Status</p>
                  <p className="text-xl font-semibold text-gold-500">{tracking.status}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Estimated Delivery</p>
                  <p className="text-xl font-semibold text-white">{tracking.estimatedDelivery}</p>
                </div>
              </div>

              <div className="border-t border-dark-700 pt-8">
                <h3 className="text-xl font-semibold text-white mb-6">Tracking Timeline</h3>
                <div className="space-y-4">
                  {tracking.timeline.map((item: any, index: number) => (
                    <div key={index} className="flex items-start">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        item.completed ? 'bg-gold-500' : 'bg-dark-700'
                      }`}>
                        {item.completed && (
                          <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <div className="ml-4 flex-1">
                        <p className={`font-semibold ${item.completed ? 'text-white' : 'text-gray-500'}`}>
                          {item.status}
                        </p>
                        <p className="text-sm text-gray-400">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-dark-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">Need Help?</h3>
              <p className="text-gray-400 mb-4">
                If you have questions about your order, contact our support team.
              </p>
              <a 
                href="mailto:support@intshebe.co.za"
                className="text-gold-500 hover:text-gold-400 font-semibold"
              >
                Contact Support →
              </a>
            </div>
          </div>
        )}

        <div className="mt-8 bg-dark-800 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-3">Tracking Tips</h3>
          <ul className="space-y-2 text-gray-400">
            <li>• Your order number can be found in your confirmation email</li>
            <li>• Tracking information is updated every 24 hours</li>
            <li>• Orders are processed within 1-2 business days</li>
            <li>• Contact us if your tracking hasn't updated in 3 days</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
