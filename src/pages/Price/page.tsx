import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const products = [
  { id: 1, name: 'Budget Commuter', price: 899, img: '/images/folding-bike-updated.webp', alt: 'E-Bike under 1000' },
  { id: 2, name: 'Metro Glide', price: 1299, img: '/images/city-bike-real.jpg', alt: 'E-Bike under 2000' },
  { id: 3, name: 'Aero Speedster', price: 2499, img: '/images/racing-bike-real.webp', alt: 'E-Bike over 2000' },
];

export default function Price() {
  const navigate = useNavigate();
  const [minPrice, setMinPrice] = useState(500);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/products');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-6">Shop by Price</h1>

        {/* Filter Form */}
        <div className="flex flex-col bg-white p-8 rounded-xl shadow-md w-full max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mt-0 mb-4">Select Your Budget</h2>
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[140px] flex flex-col">
              <label htmlFor="min-price" className="mb-2 font-medium text-gray-700">Min Price ($)</label>
              <input
                type="number"
                id="min-price"
                value={minPrice}
                onChange={(e) => setMinPrice(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>
            <div className="flex-1 min-w-[140px] flex flex-col">
              <label htmlFor="max-price" className="mb-2 font-medium text-gray-700">Max Price ($)</label>
              <input
                type="number"
                id="max-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>
            <div>
              <button
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-2.5 rounded-md cursor-pointer border-none transition-colors"
              >
                Filter
              </button>
            </div>
          </form>
        </div>

        {/* Product Cards */}
        <div className="flex flex-wrap justify-center gap-5 my-4 mx-3 w-full max-w-6xl">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <img src={product.img} alt={product.alt} className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-1">{product.name}</h3>
              <p className="text-gray-600 font-medium mb-4">Price: ${product.price.toLocaleString()}.00</p>
              <div className="flex justify-center items-center mt-auto">
                <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
