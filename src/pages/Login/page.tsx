import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = role === 'admin' ? 'Admin' : email.split('@')[0];
    login({ name, email, role });
    navigate(role === 'admin' ? '/dashboard' : '/user-dashboard');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="flex flex-col bg-white p-8 rounded-xl shadow-md w-full max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mt-0 mb-2">Welcome to VoltRider E-Bikes</h2>
          <p className="text-center text-gray-500 mb-6">Sign in to your account to continue.</p>

          <form id="login-form" onSubmit={handleSubmit}>
            <div className="mb-4 flex flex-col">
              <label htmlFor="email" className="mb-2 font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            <div className="mb-4 flex flex-col">
              <label htmlFor="role" className="mb-2 font-medium text-gray-700">Login As</label>
              <select
                id="role"
                name="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 outline-none focus:border-yellow-500 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <option value="user">Normal User</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div className="mb-4 flex flex-col">
              <label htmlFor="password" className="mb-2 font-medium text-gray-700">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            <div className="mt-4">
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2.5 px-4 rounded-md cursor-pointer border-none transition-colors"
              >
                Sign In
              </button>
            </div>

            <div className="text-center mt-4">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="text-yellow-500 hover:text-yellow-600 underline font-medium">Sign up</Link>
              </p>
            </div>
          </form>
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
