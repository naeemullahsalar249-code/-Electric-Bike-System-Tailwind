import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    navigate('/');
  };

  const dashboardPath =
    user?.role === 'admin' ? '/dashboard' : '/user-dashboard';

  return (
    <nav className="relative flex justify-between items-center px-6 py-4 bg-white shadow-sm">
      {/* Brand */}
      <Link
        to="/"
        className="text-2xl font-bold text-yellow-500 tracking-wide no-underline"
      >
        VoltRider E-Bikes
      </Link>

      {/* Hamburger */}
      <button
        className="md:hidden text-2xl bg-transparent text-gray-800 border-none cursor-pointer p-0"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>

      {/* Nav links */}
      <ul
        className={`
          ${menuOpen ? 'flex' : 'hidden'}
          md:flex flex-col md:flex-row
          absolute md:static top-16 left-0 w-full md:w-auto
          bg-white md:bg-transparent
          shadow-md md:shadow-none
          list-none m-0 p-0 gap-0 md:gap-5
          z-10
        `}
      >
        <li className="flex items-center">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors"
          >
            Home
          </Link>
        </li>

        {/* Dropdown: Search Bikes */}
        <li className="relative flex items-center group">
          <Link
            to="/products"
            className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors"
          >
            Search Bikes ▼
          </Link>
          <div className="hidden group-hover:flex flex-col absolute top-full left-0 bg-white shadow-md rounded min-w-[150px] z-20 py-2">
            <Link to="/categories" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">By Category</Link>
            <Link to="/price" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">By Price</Link>
            <Link to="/advanced-search" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Advanced Search</Link>
          </div>
        </li>

        <li className="flex items-center">
          <Link to="/services" onClick={() => setMenuOpen(false)} className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">Services</Link>
        </li>
        <li className="flex items-center">
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">About</Link>
        </li>
        <li className="flex items-center">
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">Contact</Link>
        </li>

        {user && (
          <li className="flex items-center">
            <Link to={dashboardPath} onClick={() => setMenuOpen(false)} className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">Dashboard</Link>
          </li>
        )}

        <li className="flex items-center">
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">Cart</Link>
        </li>

        {/* Account Dropdown */}
        <li className="relative flex items-center group">
          <a href="#" className="block px-4 py-4 md:py-0 font-medium text-gray-800 hover:text-yellow-500 no-underline border-b border-gray-100 md:border-none transition-colors">
            {user ? `Hello, ${user.name} ▼` : 'Account ▼'}
          </a>
          <div className="hidden group-hover:flex flex-col absolute top-full right-0 bg-white shadow-md rounded min-w-[160px] z-20 py-2">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Dashboard (Admin)</Link>
                    <Link to="/admin-settings" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Admin Settings</Link>
                  </>
                )}
                {user.role !== 'admin' && (
                  <Link to="/user-dashboard" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Dashboard</Link>
                )}
                <a href="#" onClick={handleLogout} className="px-4 py-2 text-red-500 hover:bg-gray-50 no-underline transition-colors">Logout</a>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-yellow-500 hover:bg-gray-50 no-underline transition-colors">Sign Up</Link>
              </>
            )}
          </div>
        </li>
      </ul>
    </nav>
  );
}
