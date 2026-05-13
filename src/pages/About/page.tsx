import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-6">About VoltRider</h1>

        <section className="max-w-3xl mx-auto leading-relaxed text-gray-700">
          <p className="mb-4 leading-7">
            At <strong>VoltRider E-Bikes</strong>, our mission is to revolutionize the way people commute,
            explore, and experience the outdoors. Founded in 2020, we believe that electric bikes represent
            the future of sustainable, accessible, and thrilling transportation.
          </p>
          <p className="mb-4 leading-7">
            Our team of engineers and cycling enthusiasts design each model with a singular focus: combining
            cutting-edge motor technology with uncompromising build quality. Whether you're navigating crowded
            city streets on our Metro Glide or conquering rocky mountain trails with the Peak Explorer, every
            VoltRider is built to empower your journey.
          </p>
          <p className="mb-6 leading-7">
            We are committed to reducing the global carbon footprint one ride at a time, without sacrificing
            performance or style. Join the VoltRider family today and experience the difference.
          </p>

          <div className="flex justify-center items-center mt-4">
            <Link to="/products">
              <button className="bg-transparent hover:bg-yellow-500 text-yellow-500 hover:text-white font-bold px-8 py-4 rounded-md text-lg cursor-pointer border border-yellow-500 transition-colors">
                View Our E-Bikes
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer minimal />
    </div>
  );
}
