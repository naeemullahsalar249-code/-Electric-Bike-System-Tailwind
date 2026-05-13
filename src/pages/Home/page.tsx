import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative">
      {/* Subtle background image */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: "url('/images/bike-hero-updated.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.07,
        }}
      />

      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        {/* Hero */}
        <section className="w-full text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mt-0 mb-3">Welcome to VoltRider E-Bikes</h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            Experience the future of commuting and adventure with our premium electric bikes.
          </p>
          <div className="flex justify-center items-center mt-6">
            <Link to="/products">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-4 rounded-md text-lg cursor-pointer border-none transition-colors">
                Shop Now
              </button>
            </Link>
          </div>
        </section>

        {/* Featured Models */}
        <section className="w-full">
          <h2 className="text-3xl font-bold text-center text-gray-900 mt-6 mb-0">Featured Models</h2>
          <div className="flex flex-wrap justify-center gap-5 my-9 mx-3 w-full max-w-6xl">

            <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <img src="/images/mountain-bike-real.webp" alt="Mountain E-Bike" className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0">Peak Explorer</h3>
              <p className="text-gray-600 leading-relaxed">Conquer any trail with our high-torque mountain e-bike.</p>
              <div className="flex justify-center items-center mt-4">
                <Link to="/products" className="text-yellow-500 hover:text-yellow-600 font-bold no-underline hover:underline transition-colors mt-auto">
                  View Details
                </Link>
              </div>
            </div>

            <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <img src="/images/city-bike-real.jpg" alt="City E-Bike" className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0">Metro Glide</h3>
              <p className="text-gray-600 leading-relaxed">The perfect companion for your daily urban commute.</p>
              <div className="flex justify-center items-center mt-4">
                <Link to="/products" className="text-yellow-500 hover:text-yellow-600 font-bold no-underline hover:underline transition-colors mt-auto">
                  View Details
                </Link>
              </div>
            </div>

            <div className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <img src="/images/racing-bike-real.webp" alt="Racing E-Bike" className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0">Aero Speedster</h3>
              <p className="text-gray-600 leading-relaxed">Lightweight and lightning fast for the road.</p>
              <div className="flex justify-center items-center mt-4">
                <Link to="/products" className="text-yellow-500 hover:text-yellow-600 font-bold no-underline hover:underline transition-colors mt-auto">
                  View Details
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
