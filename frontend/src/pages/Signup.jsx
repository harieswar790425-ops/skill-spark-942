import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SignupForm from '../components/SignupForm';
import SocialSignup from '../components/SocialSignup';
import signupHero from '../assets/user_signup.jpg';

export default function Signup() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Join LearnHub
            </h1>
            <p className="text-lg text-gray-700">
              Create your account and start learning from world-class instructors today.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">✓</span>
                Access to 500+ courses
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">✓</span>
                Earn certificates
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">✓</span>
                Learn at your own pace
              </li>
            </ul>
            <img src={signupHero} alt="User signing up" className="rounded-2xl shadow-lg" />
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <SignupForm />
            <SocialSignup />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}