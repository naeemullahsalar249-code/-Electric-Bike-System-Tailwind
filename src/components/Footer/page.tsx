import { Link } from 'react-router-dom';

interface FooterProps {
  minimal?: boolean;
}

export default function Footer({ minimal = false }: FooterProps) {
  if (minimal) {
    return (
      <footer className="bg-white border-t border-gray-200 py-6 px-6 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-around gap-5">
          <div className="flex flex-col gap-3 min-w-[200px]">
            <h2 className="text-lg font-bold text-gray-900 mb-2">VoltRider E-Bikes</h2>
            <p className="text-gray-500 m-0">&copy; 2026 VoltRider E-Bikes.</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-around gap-5">
        <div className="flex flex-col gap-3 min-w-[200px]">
          <h2 className="text-lg font-bold text-gray-900 mb-2">VoltRider E-Bikes</h2>
          <p className="text-gray-500 m-0">Powering your journey forward.</p>
        </div>
        <div className="flex flex-col gap-3 min-w-[200px]">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Links</h3>
          <Link to="/about" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">About Us</Link>
          <Link to="/contact" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">Contact Us</Link>
          <Link to="/services" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">Services &amp; Support</Link>
        </div>
        <div className="flex flex-col gap-3 min-w-[200px]">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Follow Us</h3>
          <a href="#" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">Facebook</a>
          <a href="#" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">Instagram</a>
          <a href="#" className="text-gray-600 hover:text-yellow-500 no-underline transition-colors">Twitter</a>
        </div>
      </div>
      <div className="text-center mt-4">
        <p className="text-gray-400 m-0">&copy; 2026 VoltRider E-Bikes. All rights reserved.</p>
      </div>
    </footer>
  );
}
