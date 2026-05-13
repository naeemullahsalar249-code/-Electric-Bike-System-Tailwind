import { useState } from 'react';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

interface CartItem {
  id: number;
  img: string;
  alt: string;
  name: string;
  price: number;
  qty: number;
}

const initialItems: CartItem[] = [
  { id: 1, img: '/images/mountain-bike-real.webp', alt: 'Peak Explorer', name: 'Peak Explorer Mountain E-Bike', price: 1899, qty: 1 },
  { id: 2, img: '/images/city-bike-real.jpg', alt: 'Metro Glide', name: 'Metro Glide City E-Bike', price: 1299, qty: 2 },
];

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>(initialItems);

  const updateQty = (id: number, qty: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item)));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 50;
  const total = subtotal + shipping;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-6">Your Shopping Cart</h1>

        <section className="w-full max-w-5xl">
          {/* Table */}
          <div className="w-full overflow-x-auto mt-5">
            <table className="w-full border-collapse rounded-xl overflow-hidden bg-white shadow-sm">
              <thead className="bg-yellow-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-bold min-w-[80px]">Image</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[200px]">Product Name</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[80px]">Quantity</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Price</th>
                  <th className="px-4 py-3 text-left font-bold min-w-[100px]">Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr
                    key={item.id}
                    className={`${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100 transition-colors`}
                  >
                    <td className="px-4 py-3 border-b border-gray-100">
                      <img src={item.img} alt={item.alt} className="w-20 rounded-md" />
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{item.name}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={item.qty}
                        min={1}
                        onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                        className="w-16 px-2 py-1 border border-gray-300 rounded-md text-center outline-none focus:border-yellow-500"
                      />
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">${item.price.toLocaleString()}.00</td>
                    <td className="px-4 py-3 border-b border-gray-100 font-bold text-gray-900">
                      ${(item.price * item.qty).toLocaleString()}.00
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Order Summary */}
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-6 mt-6 ml-auto w-full max-w-sm shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2 text-gray-700">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}.00</span>
            </div>
            <div className="flex justify-between mb-2 text-gray-700">
              <span>Shipping</span>
              <span>${shipping}.00</span>
            </div>
            <div className="flex justify-between mb-4 font-bold text-xl text-gray-900 border-t border-gray-100 pt-2">
              <span>Total</span>
              <span>${total.toLocaleString()}.00</span>
            </div>
            <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-4 rounded-md cursor-pointer border-none transition-colors">
              Proceed to Checkout
            </button>
          </div>
        </section>
      </main>

      <Footer minimal />
    </div>
  );
}
