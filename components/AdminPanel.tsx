import React, { useState } from 'react';
import { PAYMENT_GATEWAYS } from '../constants';
import { PaymentGateway } from '../types';
import { Settings, Save, Eye, EyeOff } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [gateways, setGateways] = useState<PaymentGateway[]>(PAYMENT_GATEWAYS);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  const toggleGateway = (id: string) => {
    setGateways(prev => prev.map(g => 
      g.id === id ? { ...g, enabled: !g.enabled } : g
    ));
  };

  const toggleTestMode = (id: string) => {
    setGateways(prev => prev.map(g => 
      g.id === id ? { ...g, testMode: !g.testMode } : g
    ));
  };

  const updateConfig = (id: string, key: string, value: string) => {
    setGateways(prev => prev.map(g => 
      g.id === id ? { ...g, config: { ...g.config, [key]: value } } : g
    ));
  };

  const handleSave = () => {
    // In production, this would save to backend/database
    localStorage.setItem('payment_gateways', JSON.stringify(gateways));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-dark-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white mb-2">Payment Gateway Settings</h1>
            <p className="text-white/60">Configure your South African payment providers</p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-gold-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
          >
            <Save className="w-5 h-5" />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>

        <div className="space-y-6">
          {gateways.map((gateway) => (
            <div key={gateway.id} className="bg-white/5 border border-white/10 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{gateway.name}</h3>
                  <p className="text-white/60 text-sm">{gateway.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <span className="text-white/70 text-sm">Test Mode</span>
                    <input
                      type="checkbox"
                      checked={gateway.testMode}
                      onChange={() => toggleTestMode(gateway.id)}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-gold-500 focus:ring-gold-500"
                    />
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <span className="text-white/70 text-sm">Enabled</span>
                    <input
                      type="checkbox"
                      checked={gateway.enabled}
                      onChange={() => toggleGateway(gateway.id)}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-gold-500 focus:ring-gold-500"
                    />
                  </label>
                </div>
              </div>

              {gateway.enabled && (
                <div className="space-y-4 mt-6 pt-6 border-t border-white/10">
                  <h4 className="text-white font-semibold flex items-center gap-2">
                    <Settings className="w-4 h-4 text-gold-500" />
                    Configuration
                  </h4>
                  {Object.entries(gateway.config).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-white/70 text-sm mb-2 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                      <div className="relative">
                        <input
                          type={showKeys[`${gateway.id}-${key}`] ? 'text' : 'password'}
                          value={value}
                          onChange={(e) => updateConfig(gateway.id, key, e.target.value)}
                          placeholder={`Enter ${key}`}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 pr-12 text-white placeholder-white/40 focus:border-gold-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKeys(prev => ({ ...prev, [`${gateway.id}-${key}`]: !prev[`${gateway.id}-${key}`] }))}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                        >
                          {showKeys[`${gateway.id}-${key}`] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mt-4">
                    <p className="text-amber-500 text-sm">
                      <strong>Note:</strong> Get your API credentials from the {gateway.name} merchant dashboard.
                      {gateway.testMode && ' You are currently in test mode.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
          <h3 className="text-white font-bold mb-2">Setup Instructions</h3>
          <ul className="text-white/70 text-sm space-y-2 list-disc list-inside">
            <li>Enable the payment gateway you want to use</li>
            <li>Enter your API credentials from the provider's dashboard</li>
            <li>Test in test mode before going live</li>
            <li>Save your changes when done</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
