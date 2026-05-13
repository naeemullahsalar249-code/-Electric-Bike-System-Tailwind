import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const products = [
  { id: 1, name: 'Peak Explorer', price: '$1,899.00', img: '/images/mountain-bike-real.webp', alt: 'Peak Explorer' },
  { id: 2, name: 'Metro Glide', price: '$1,299.00', img: '/images/city-bike-real.jpg', alt: 'Metro Glide' },
  { id: 3, name: 'Aero Speedster', price: '$2,499.00', img: '/images/racing-bike-real.webp', alt: 'Aero Speedster' },
  { id: 4, name: 'City Folder X', price: '$1,099.00', img: '/images/folding-bike-real.png', alt: 'City Folder X' },
];

export default function Products() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-6">All E-Bikes</h1>

        <div className="flex flex-wrap justify-center gap-5 my-9 mx-3 w-full max-w-6xl">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <img src={product.img} alt={product.alt} className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-1">{product.name}</h3>
              <p className="text-gray-600 font-medium mb-4">{product.price}</p>
              <div className="flex justify-center items-center mt-auto">
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-4 py-2 rounded-md text-sm cursor-pointer border-none transition-colors"
                  onClick={() => navigate('/cart')}
                >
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
