import { FormEvent, useState } from 'react';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mt-0 mb-2">Contact Us</h1>
        <p className="text-center text-gray-500 mb-6">We'd love to hear from you. Send us a message!</p>

        <div className="flex flex-col bg-white p-8 rounded-xl shadow-md w-full max-w-md mx-auto">
          {submitted ? (
            <p className="text-center text-green-600 font-medium">
              ✅ Thank you! Your message has been sent.
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4 flex flex-col">
                <label htmlFor="name" className="mb-2 font-medium text-gray-700">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
                />
              </div>

              <div className="mb-4 flex flex-col">
                <label htmlFor="email" className="mb-2 font-medium text-gray-700">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors"
                />
              </div>

              <div className="mb-4 flex flex-col">
                <label htmlFor="message" className="mb-2 font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="How can we help you?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 text-gray-900 outline-none focus:border-yellow-500 transition-colors resize-y"
                />
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2.5 px-4 rounded-md cursor-pointer border-none transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
