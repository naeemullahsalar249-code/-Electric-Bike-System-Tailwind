import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function UserDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">My Account</h1>
        <p className="text-center text-gray-500 mb-6">Welcome back! Manage your orders, bikes, and account settings here.</p>

        {/* Top Metrics */}
        <section className="flex flex-wrap justify-center gap-5 w-full max-w-6xl mb-8">
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">My Rewards Points</h3>
            <p className="text-4xl font-bold text-yellow-500 my-2">450</p>
            <div className="mt-2"><button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors">Redeem Points</button></div>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Account Status</h3>
            <p className="text-4xl font-bold text-green-600 my-2">Active Member</p>
            <div className="mt-2"><button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">Edit Profile</button></div>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">My Wishlist</h3>
            <p className="text-4xl font-bold text-amber-500 my-2">2 Items</p>
            <div className="mt-2"><button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">View Wishlist</button></div>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Store Credit</h3>
            <p className="text-4xl font-bold text-yellow-500 my-2">$25.00</p>
            <div className="mt-2"><button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">Add Funds</button></div>
          </div>
        </section>

        {/* Loyalty Progress */}
        <section className="w-full max-w-6xl mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-2">
            Loyalty Tier: <span className="text-gray-400">Silver</span>
          </h2>
          <div className="bg-gray-200 rounded-lg w-full h-5 overflow-hidden mb-2">
            <div className="bg-yellow-500 h-full" style={{ width: '65%' }} />
          </div>
          <p className="text-sm text-gray-500 mt-0">
            You are 350 points away from the <strong>Gold</strong> tier! Keep riding!
          </p>
        </section>

        {/* Garage & Impact Stats */}
        <section className="w-full max-w-6xl flex flex-wrap gap-8 mb-8 justify-between">
          <div className="flex-[1.5] min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">My Garage (Registered Bikes)</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">⛰️</div>
                  <div>
                    <strong className="text-lg text-gray-900">Peak Explorer Mountain</strong>
                    <p className="m-0 text-sm text-gray-500">Serial: <span className="font-mono">VR-MTB-2026-8901</span></p>
                    <p className="m-0 text-sm text-green-600 font-bold">Warranty Active until Oct 2028</p>
                  </div>
                </div>
                <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-3 py-1.5 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">Book Service</button>
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 bg-cyan-50 rounded-lg flex items-center justify-center text-3xl border-2 border-dashed border-cyan-400">➕</div>
                <div>
                  <strong className="text-lg text-cyan-500">Register New Bike</strong>
                  <p className="m-0 text-sm text-gray-500">Activate warranty &amp; tracking.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">My Impact Stats</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-center gap-4">
              {[
                { icon: '🌍', label: 'CO2 Saved', value: '145 kg', valueClass: 'text-green-600' },
                { icon: '🛣️', label: 'Distance Ridden', value: '850 miles', valueClass: 'text-yellow-500' },
                { icon: '⏱️', label: 'Time in Saddle', value: '42 hrs', valueClass: 'text-amber-500' },
              ].map((stat) => (
                <div key={stat.label} className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-gray-700">{stat.icon} {stat.label}</span>
                  <strong className={`text-2xl ${stat.valueClass}`}>{stat.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recommended, Support, Addresses */}
        <section className="w-full max-w-6xl flex flex-wrap gap-8 mb-8 justify-between">
          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Recommended for You</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              {[
                { icon: '🚲', name: 'City Commuter Pro', price: '$1,499', oldPrice: '$1,699' },
                { icon: '🪖', name: 'Advanced LED Helmet', price: '$89', oldPrice: null },
              ].map((item) => (
                <div key={item.name} className="flex gap-4 items-center mb-4 border-b border-gray-100 pb-2">
                  <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-2xl">{item.icon}</div>
                  <div>
                    <strong className="text-gray-900">{item.name}</strong>
                    <p className="m-0 text-yellow-500 font-bold">
                      {item.price}{' '}
                      {item.oldPrice && <span className="text-xs text-gray-400 line-through">{item.oldPrice}</span>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">My Support Tickets</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="mb-4 border-b border-gray-100 pb-2">
                <strong className="text-gray-900">Ticket #T-4029</strong>{' '}
                <span className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded ml-2">Resolved</span>
                <p className="my-1 text-sm text-gray-700">Issue with battery charger.</p>
              </div>
              <div>
                <strong className="text-gray-900">Ticket #T-5192</strong>{' '}
                <span className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded ml-2">Open</span>
                <p className="my-1 text-sm text-gray-700">Inquiry about warranty extension.</p>
              </div>
              <div className="mt-4">
                <button className="w-full bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">Create New Ticket</button>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Saved Information</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="mb-4 border-b border-gray-100 pb-2">
                <h4 className="m-0 mb-2 text-gray-900 font-semibold">Primary Address</h4>
                <p className="m-0 text-sm text-gray-600">123 Electric Ave<br />Seattle, WA 98101</p>
                <a href="#" className="text-xs text-yellow-500 hover:underline no-underline">Edit Address</a>
              </div>
              <div>
                <h4 className="m-0 mb-2 text-gray-900 font-semibold">Payment Method</h4>
                <p className="m-0 text-sm text-gray-600">Visa ending in **** 4242</p>
                <a href="#" className="text-xs text-yellow-500 hover:underline no-underline">Manage Cards</a>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Orders Table */}
        <section className="w-full max-w-6xl mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-2xl font-bold text-gray-900 m-0">My Recent Orders</h2>
            <a href="#" className="text-yellow-500 font-bold no-underline hover:underline">View Order History →</a>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse rounded-xl overflow-hidden bg-white shadow-sm">
              <thead className="bg-yellow-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Order ID</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[200px]">Product</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Date</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Status</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Total</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">#ORD-8901</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">Peak Explorer Mountain E-Bike</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">Oct 12, 2026</td>
                  <td className="px-4 py-3 border-b border-gray-100 font-bold text-green-600">Shipped</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">$1,899.00</td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-3 py-1 rounded-md text-xs cursor-pointer border border-yellow-500 transition-colors">Track</button>
                  </td>
                </tr>
                <tr className="bg-white hover:bg-gray-100 transition-colors">
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">#ORD-8850</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">Safety Helmet &amp; Lock Bundle</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">Sep 05, 2026</td>
                  <td className="px-4 py-3 border-b border-gray-100 font-bold text-green-600">Delivered</td>
                  <td className="px-4 py-3 border-b border-gray-100 text-gray-700">$125.00</td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-3 py-1 rounded-md text-xs cursor-pointer border border-yellow-500 transition-colors">Invoice</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer minimal />
    </div>
  );
}
