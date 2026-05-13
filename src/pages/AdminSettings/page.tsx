import { FormEvent, useState } from 'react';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function AdminSettings() {
  const [storeName, setStoreName] = useState('VoltRider E-Bikes');
  const [taxRate, setTaxRate] = useState(8.5);
  const [adminEmail, setAdminEmail] = useState('admin@voltrider.com');
  const [payCard, setPayCard] = useState(true);
  const [payPaypal, setPayPaypal] = useState(true);
  const [payCrypto, setPayCrypto] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Admin Configuration</h1>
        <p className="text-center text-gray-500 mb-6">Manage store-wide settings and administrative preferences.</p>

        <div className="flex flex-col bg-white p-8 rounded-xl shadow-md w-full max-w-xl mx-auto">
          {saved && (
            <p className="text-center text-green-600 font-medium mb-4">✅ Settings saved successfully!</p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex flex-col">
              <label htmlFor="store-name" className="mb-2 font-medium text-gray-700">Store Name</label>
              <input
                type="text"
                id="store-name"
                name="store-name"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            <div className="mb-4 flex flex-col">
              <label htmlFor="tax-rate" className="mb-2 font-medium text-gray-700">Default Tax Rate (%)</label>
              <input
                type="number"
                id="tax-rate"
                name="tax-rate"
                value={taxRate}
                step={0.1}
                onChange={(e) => setTaxRate(parseFloat(e.target.value))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            <div className="mb-4 flex flex-col">
              <label htmlFor="admin-email" className="mb-2 font-medium text-gray-700">Admin Notifications Email</label>
              <input
                type="email"
                id="admin-email"
                name="admin-email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Payment Methods</h3>

            <div className="flex flex-row gap-3 items-center mb-3">
              <input
                type="checkbox"
                id="pay-card"
                checked={payCard}
                onChange={(e) => setPayCard(e.target.checked)}
                className="w-4 h-4 accent-yellow-500 cursor-pointer"
              />
              <label htmlFor="pay-card" className="font-medium text-gray-700 cursor-pointer">Credit/Debit Cards</label>
            </div>

            <div className="flex flex-row gap-3 items-center mb-3">
              <input
                type="checkbox"
                id="pay-paypal"
                checked={payPaypal}
                onChange={(e) => setPayPaypal(e.target.checked)}
                className="w-4 h-4 accent-yellow-500 cursor-pointer"
              />
              <label htmlFor="pay-paypal" className="font-medium text-gray-700 cursor-pointer">PayPal</label>
            </div>

            <div className="flex flex-row gap-3 items-center mb-6">
              <input
                type="checkbox"
                id="pay-crypto"
                checked={payCrypto}
                onChange={(e) => setPayCrypto(e.target.checked)}
                className="w-4 h-4 accent-yellow-500 cursor-pointer"
              />
              <label htmlFor="pay-crypto" className="font-medium text-gray-700 cursor-pointer">Cryptocurrency</label>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-md text-lg cursor-pointer border-none transition-colors"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
