import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const categories = [
  { name: 'Mountain E-Bikes', desc: 'Built for rough terrain and steep inclines.', img: '/images/mountain-bike-real.webp', alt: 'Mountain E-Bikes' },
  { name: 'City Commuters', desc: 'Sleek design for navigating urban environments.', img: '/images/city-bike-real.jpg', alt: 'City E-Bikes' },
  { name: 'Racing E-Bikes', desc: 'High speed, aerodynamic, and incredibly lightweight.', img: '/images/racing-bike-real.webp', alt: 'Racing E-Bikes' },
  { name: 'Folding E-Bikes', desc: 'Compact and perfect for those with limited storage.', img: '/images/folding-bike-real.png', alt: 'Folding E-Bikes' },
];

export default function Categories() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Shop by Category</h1>
        <p className="text-center text-gray-500 mb-6">Find the perfect e-bike for your lifestyle.</p>

        <div className="flex flex-wrap justify-center gap-5 my-9 mx-3 w-full max-w-6xl">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 w-72 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <img src={cat.img} alt={cat.alt} className="w-full h-48 object-contain rounded-md mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mt-0 mb-2">{cat.name}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{cat.desc}</p>
              <div className="flex justify-center items-center mt-auto">
                <Link to="/products" className="text-yellow-500 hover:text-yellow-600 font-bold no-underline hover:underline transition-colors">
                  Explore Collection
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
