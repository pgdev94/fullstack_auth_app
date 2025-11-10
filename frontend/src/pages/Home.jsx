import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const Home = () => {
  const { token } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!token ? (
          <section className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                Create a digital business card in minutes
              </h1>
              <p className="text-lg text-gray-600 max-w-xl">
                Share your professional identity with a clean, customizable digital card — downloadable as PNG or PDF. Secure, simple, and mobile-friendly.
              </p>

              <div className="flex items-center space-x-4">
                <a href="/login" className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">
                  Get started
                </a>
                <a href="/signup" className="inline-flex items-center px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
                  Create account
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <h4 className="font-semibold">Easy</h4>
                  <p className="text-sm text-gray-500">Fill a short form and save your card.</p>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <h4 className="font-semibold">Shareable</h4>
                  <p className="text-sm text-gray-500">Download your card as an image/pdf.</p>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <h4 className="font-semibold">Secure</h4>
                  <p className="text-sm text-gray-500">Private until you choose to share it.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-sm p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl text-gray-50">
                <h2 className="text-2xl font-bold">Your Name</h2>
                <p className="text-indigo-300">Your Title</p>
                <hr className="my-4 border-gray-700" />
                <p className="text-sm">📞 (555) 555-0123</p>
                <p className="text-sm">✉️ hello@example.com</p>
                <div className="mt-4">
                  <a href="/card" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md">Preview your card</a>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="py-12">
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <h2 className="text-2xl font-bold">Welcome back</h2>
              <p className="mt-2 text-gray-600">You're signed in. Go to <a href="/card" className="text-indigo-600">My Card</a> to edit or download your digital card.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Home;