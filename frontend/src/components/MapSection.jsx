import React from 'react';

export default function MapSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Find Us</h2>
          <p className="mt-2 text-gray-600">Visit our headquarters in downtown San Francisco.</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl h-80 md:h-96 shadow-inner flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow">
              <span className="text-2xl">📍</span>
            </div>
            <p className="mt-3 font-medium text-gray-700">Interactive map coming soon</p>
            <a
              href="https://maps.google.com/?q=123+Education+St+San+Francisco+CA"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-indigo-600 hover:text-indigo-700 duration-300"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}