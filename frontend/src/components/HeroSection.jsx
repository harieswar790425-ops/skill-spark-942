import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/online_courses.jpg';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
            Learn Without Limits
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Access thousands of expert-led courses and accelerate your career from anywhere.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/courses" className="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 active:scale-95 duration-300 shadow-lg">Explore Courses</Link>
            <Link to="/signup" className="bg-white text-indigo-600 border border-indigo-600 px-6 py-3 rounded-2xl hover:bg-indigo-50 active:scale-95 duration-300 shadow">Get Started</Link>
          </div>
        </div>
        <div className="relative">
          <img src={heroImage} alt="Online learning" className="rounded-2xl shadow-2xl" />
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-indigo-200 rounded-2xl -z-10" />
        </div>
      </div>
    </section>
  );
}