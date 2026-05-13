import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Admin Dashboard</h1>
        <p className="text-center text-gray-500 mb-6">Manage your store's performance, orders, and inventory.</p>

        {/* Quick Actions */}
        <section className="w-full max-w-6xl mb-8 flex gap-3 justify-center flex-wrap">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors">➕ Add New Product</button>
          <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">📊 Generate Sales Report</button>
          <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">📧 Send Newsletter</button>
          <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">⚙️ Store Settings</button>
          <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">👥 Manage Users</button>
        </section>

        {/* Key Metrics */}
        <section className="flex flex-wrap justify-center gap-5 w-full max-w-6xl mb-8">
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Total Revenue</h3>
            <p className="text-4xl font-bold text-yellow-500 my-2">$45,230</p>
            <p className="text-sm text-green-600">▲ +12% from last month</p>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Active Orders</h3>
            <p className="text-4xl font-bold text-amber-500 my-2">12</p>
            <p className="text-sm text-gray-500">4 pending shipment</p>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Total Customers</h3>
            <p className="text-4xl font-bold text-yellow-500 my-2">1,284</p>
            <p className="text-sm text-green-600">▲ +35 new this week</p>
          </div>
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mt-0">Inventory Alerts</h3>
            <p className="text-4xl font-bold text-red-500 my-2">3 Models</p>
            <div className="mt-2">
              <button className="w-full bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border border-yellow-500 transition-colors">Restock</button>
            </div>
          </div>
        </section>

        {/* Revenue & Activity */}
        <section className="w-full max-w-6xl flex flex-wrap gap-8 mb-8 justify-between">
          {/* Revenue Breakdown */}
          <div className="flex-[1.5] min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Revenue by Category</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm h-full">
              {[
                { label: 'Mountain E-Bikes', amount: '$22,500', pct: '65%', color: 'bg-yellow-500' },
                { label: 'City Commuters', amount: '$15,200', pct: '45%', color: 'bg-amber-400' },
                { label: 'Racing E-Bikes', amount: '$5,800', pct: '20%', color: 'bg-blue-500' },
                { label: 'Accessories & Parts', amount: '$1,730', pct: '8%', color: 'bg-orange-400' },
              ].map((row) => (
                <div key={row.label} className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">{row.label}</span>
                    <strong className="text-gray-900">{row.amount}</strong>
                  </div>
                  <div className="bg-gray-200 rounded h-3 w-full">
                    <div className={`${row.color} h-full rounded`} style={{ width: row.pct }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Recent Activity</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm overflow-y-auto max-h-72">
              {[
                { icon: '🛒', text: <><strong>Jane Doe</strong> purchased Peak Explorer Mountain.</>, time: '10 minutes ago' },
                { icon: '👤', text: <>New user <strong>Michael B.</strong> registered.</>, time: '1 hour ago' },
                { icon: '⭐', text: <><strong>Sarah W.</strong> left a 4-star review.</>, time: '3 hours ago' },
                { icon: '⚠️', text: <>Stock low: <strong>Advanced LED Helmet</strong>.</>, time: '5 hours ago' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 mb-4">
                  <div className="text-xl">{item.icon}</div>
                  <div>
                    <p className="m-0 text-sm text-gray-700">{item.text}</p>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Products & Support */}
        <section className="w-full max-w-6xl flex flex-wrap gap-8 mb-8 justify-between">
          {/* Top Selling */}
          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Top Selling E-Bikes</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <ul className="list-none p-0 m-0">
                {[
                  { medal: '🥇', name: 'Peak Explorer Mountain', units: '45 units' },
                  { medal: '🥈', name: 'Metro Glide City E-Bike', units: '32 units' },
                  { medal: '🥉', name: 'Aero Speedster Racing', units: '28 units' },
                  { medal: '⭐', name: 'Off-Road Beast Pro', units: '15 units' },
                ].map((item) => (
                  <li key={item.name} className="flex justify-between py-2 border-b border-gray-100 text-gray-700">
                    <span>{item.medal} {item.name}</span>
                    <strong className="text-green-600">{item.units}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Support Messages */}
          <div className="flex-1 min-w-[300px]">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-3">Support Messages</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              {[
                { name: 'Jane Doe', time: '2 hours ago', msg: 'Question about battery range for Peak Explorer...' },
                { name: 'Mark Smith', time: '5 hours ago', msg: 'Need to change shipping address on my order.' },
              ].map((ticket) => (
                <div key={ticket.name} className="mb-4 border-b border-gray-100 pb-2">
                  <strong className="text-gray-900">{ticket.name}</strong>{' '}
                  <span className="text-xs text-gray-400">({ticket.time})</span>
                  <p className="my-1 text-sm text-gray-700">{ticket.msg}</p>
                  <a href="#" className="text-xs text-yellow-500 hover:underline no-underline">Reply</a>
                  {' | '}
                  <a href="#" className="text-xs text-red-500 hover:underline no-underline">Dismiss</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Orders Table */}
        <section className="w-full max-w-6xl mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-2xl font-bold text-gray-900 m-0">Recent Orders</h2>
            <a href="#" className="text-yellow-500 font-bold no-underline hover:underline">View All Orders →</a>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse rounded-xl overflow-hidden bg-white shadow-sm">
              <thead className="bg-yellow-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Order ID</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[150px]">Customer</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[200px]">Product</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Status</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Total</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: '#ORD-8901', customer: 'Jane Doe', product: 'Peak Explorer Mountain E-Bike', status: 'Shipped', statusClass: 'text-green-600', total: '$1,899.00' },
                  { id: '#ORD-8902', customer: 'John Smith', product: 'Aero Speedster Racing E-Bike', status: 'Processing', statusClass: 'text-orange-500', total: '$2,499.00' },
                  { id: '#ORD-8903', customer: 'Emily Chen', product: 'Metro Glide City E-Bike', status: 'Processing', statusClass: 'text-orange-500', total: '$1,299.00' },
                  { id: '#ORD-8904', customer: 'Michael Brown', product: 'Peak Explorer Mountain E-Bike', status: 'Cancelled', statusClass: 'text-red-500', total: '$1,899.00' },
                ].map((order, idx) => (
                  <tr key={order.id} className={`${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100 transition-colors`}>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{order.id}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{order.customer}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{order.product}</td>
                    <td className={`px-4 py-3 border-b border-gray-100 font-bold ${order.statusClass}`}>{order.status}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{order.total}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-3 py-1 rounded-md text-xs cursor-pointer border border-yellow-500 transition-colors">Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer minimal />
    </div>
  );
}
