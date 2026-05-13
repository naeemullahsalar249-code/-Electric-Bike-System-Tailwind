import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Services() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Our Services</h1>
        <p className="text-center text-gray-500 mb-6">Comprehensive support for your e-bike journey.</p>

        <div className="flex flex-wrap justify-center gap-5 my-9 mx-3 w-full max-w-6xl">

          <div className="flex flex-col items-center text-center bg-white border border-gray-200 rounded-xl p-6 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <span className="text-4xl text-yellow-500 mb-2">🛠️</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-2">Maintenance &amp; Repairs</h3>
            <p className="text-gray-600 leading-relaxed">Expert tuning, brake adjustments, and battery health checks to keep you riding smoothly.</p>
          </div>

          <div className="flex flex-col items-center text-center bg-white border border-gray-200 rounded-xl p-6 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <span className="text-4xl text-yellow-500 mb-2">🛡️</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-2">Extended Warranty</h3>
            <p className="text-gray-600 leading-relaxed">Protect your investment with our comprehensive 3-year motor and battery warranty plans.</p>
          </div>

          <div className="flex flex-col items-center text-center bg-white border border-gray-200 rounded-xl p-6 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <span className="text-4xl text-yellow-500 mb-2">🚚</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-2">White-Glove Delivery</h3>
            <p className="text-gray-600 leading-relaxed">Get your e-bike delivered fully assembled and ready to ride right to your doorstep.</p>
          </div>

        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
