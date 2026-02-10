import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CustomerInfo, PaymentGateway } from '../types';
import { CURRENCY_SYMBOL, PAYMENT_GATEWAYS } from '../constants';
import { CreditCard, Truck, Lock, ArrowLeft } from 'lucide-react';

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [loading, setLoading] = useState(false);
  
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      province: '',
      postalCode: ''
    }
  });

  const [selectedGateway, setSelectedGateway] = useState<string>('');

  const enabledGateways = PAYMENT_GATEWAYS.filter(g => g.enabled);
  const shippingCost = 80;
  const total = cartTotal + shippingCost;

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = async () => {
    if (!selectedGateway) return;
    
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      clearCart();
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-dark-900 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-500/10 border border-green-500/30 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-serif font-bold text-white mb-4">Order Confirmed!</h2>
          <p className="text-white/70 mb-8">Thank you for your purchase. We'll send a confirmation email shortly.</p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-gold-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center text-white/70 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Cart
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div>
            {step === 'info' && (
              <form onSubmit={handleInfoSubmit} className="space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                  <h3 className="text-xl font-serif font-bold text-white mb-4 flex items-center">
                    <Truck className="w-5 h-5 mr-2 text-gold-500" />
                    Delivery Information
                  </h3>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      required
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      required
                      value={customerInfo.address.street}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: {...customerInfo.address, street: e.target.value}})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="City"
                        required
                        value={customerInfo.address.city}
                        onChange={(e) => setCustomerInfo({...customerInfo, address: {...customerInfo.address, city: e.target.value}})}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                      />
                      <select
                        required
                        value={customerInfo.address.province}
                        onChange={(e) => setCustomerInfo({...customerInfo, address: {...customerInfo.address, province: e.target.value}})}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:outline-none"
                      >
                        <option value="">Province</option>
                        <option value="GP">Gauteng</option>
                        <option value="WC">Western Cape</option>
                        <option value="KZN">KwaZulu-Natal</option>
                        <option value="EC">Eastern Cape</option>
                        <option value="FS">Free State</option>
                        <option value="LP">Limpopo</option>
                        <option value="MP">Mpumalanga</option>
                        <option value="NC">Northern Cape</option>
                        <option value="NW">North West</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      placeholder="Postal Code"
                      required
                      value={customerInfo.address.postalCode}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: {...customerInfo.address, postalCode: e.target.value}})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 text-black py-4 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 'payment' && (
              <div className="space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                  <h3 className="text-xl font-serif font-bold text-white mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-gold-500" />
                    Select Payment Method
                  </h3>

                  <div className="space-y-3">
                    {enabledGateways.map((gateway) => (
                      <label
                        key={gateway.id}
                        className={`block p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedGateway === gateway.id
                            ? 'border-gold-500 bg-gold-500/10'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gateway"
                          value={gateway.id}
                          checked={selectedGateway === gateway.id}
                          onChange={(e) => setSelectedGateway(e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-semibold">{gateway.name}</p>
                            <p className="text-white/60 text-sm">{gateway.description}</p>
                            {gateway.testMode && (
                              <span className="inline-block mt-1 text-xs bg-amber-500/20 text-amber-500 px-2 py-1 rounded">
                                Test Mode
                              </span>
                            )}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>

                  {enabledGateways.length === 0 && (
                    <p className="text-white/60 text-center py-8">
                      No payment gateways configured. Please contact support.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-center text-white/60 text-sm">
                  <Lock className="w-4 h-4 mr-2" />
                  Secure SSL encrypted payment
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('info')}
                    className="flex-1 bg-white/5 text-white py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePayment}
                    disabled={!selectedGateway || loading}
                    className="flex-1 bg-gold-500 text-black py-4 rounded-lg font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Processing...' : `Pay ${CURRENCY_SYMBOL}${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 sticky top-8">
              <h3 className="text-xl font-serif font-bold text-white mb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-white/60 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-white font-semibold">{CURRENCY_SYMBOL}{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-white/70">
                  <span>Subtotal</span>
                  <span>{CURRENCY_SYMBOL}{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Shipping</span>
                  <span>{CURRENCY_SYMBOL}{shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white text-lg font-bold pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span>{CURRENCY_SYMBOL}{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
