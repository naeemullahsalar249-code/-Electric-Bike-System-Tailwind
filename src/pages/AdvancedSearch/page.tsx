import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function AdvancedSearch() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [motor, setMotor] = useState('all');
  const [battery, setBattery] = useState('all');
  const [priceRange, setPriceRange] = useState(5000);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/products');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Advanced Search</h1>
        <p className="text-center text-gray-500 mb-6">Find your exact match using multiple filters.</p>

        {/* Search Form */}
        <div className="flex flex-col bg-white p-8 rounded-xl shadow-md w-full max-w-3xl mx-auto mb-8">
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-4">

            <div className="flex-1 min-w-[180px] flex flex-col">
              <label htmlFor="category" className="mb-2 font-medium text-gray-700">Category</label>
              <select
                id="category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 outline-none focus:border-yellow-500 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="mountain">Mountain</option>
                <option value="city">City / Commuter</option>
                <option value="racing">Racing</option>
                <option value="folding">Folding</option>
              </select>
            </div>

            <div className="flex-1 min-w-[180px] flex flex-col">
              <label htmlFor="motor" className="mb-2 font-medium text-gray-700">Motor Power</label>
              <select
                id="motor"
                name="motor"
                value={motor}
                onChange={(e) => setMotor(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 outline-none focus:border-yellow-500 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <option value="all">Any Power</option>
                <option value="250w">250W</option>
                <option value="500w">500W</option>
                <option value="750w">750W</option>
              </select>
            </div>

            <div className="flex-1 min-w-[180px] flex flex-col">
              <label htmlFor="battery" className="mb-2 font-medium text-gray-700">Battery Range</label>
              <select
                id="battery"
                name="battery"
                value={battery}
                onChange={(e) => setBattery(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 outline-none focus:border-yellow-500 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <option value="all">Any Range</option>
                <option value="30">Up to 30 miles</option>
                <option value="50">Up to 50 miles</option>
                <option value="70">70+ miles</option>
              </select>
            </div>

            <div className="flex-1 min-w-[180px] flex flex-col">
              <label htmlFor="price-range" className="mb-2 font-medium text-gray-700">
                Price Limit: ${priceRange.toLocaleString()}
              </label>
              <input
                type="range"
                id="price-range"
                name="price-range"
                min={500}
                max={5000}
                step={100}
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-yellow-500"
              />
            </div>

            <div className="w-full flex justify-center mt-2">
              <button
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-10 py-3 rounded-md text-lg cursor-pointer border-none transition-colors"
              >
                Search E-Bikes
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="flex flex-wrap justify-center gap-5 my-4 mx-3 w-full max-w-6xl">
          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <img src="/images/mountain-bike-real.webp" alt="Peak Explorer" className="w-full h-48 object-contain rounded-md mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-1">Peak Explorer</h3>
            <p className="text-gray-600 mb-4">750W | 50mi Range | $1,899</p>
            <div className="flex justify-center items-center mt-auto">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors">
                View Details
              </button>
            </div>
          </div>

          <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <img src="/images/racing-bike-real.webp" alt="Aero Speedster" className="w-full h-48 object-contain rounded-md mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-1">Aero Speedster</h3>
            <p className="text-gray-600 mb-4">500W | 70mi Range | $2,499</p>
            <div className="flex justify-center items-center mt-auto">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
