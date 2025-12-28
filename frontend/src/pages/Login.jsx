import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginForm from '../components/LoginForm';
import SocialLogin from '../components/SocialLogin';
import ForgotPassword from '../components/ForgotPassword';

export default function Login() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
        <div className="w-full max-w-md">
          <LoginForm />
          <SocialLogin />
          <ForgotPassword />
        </div>
      </main>
      <Footer />
    </>
  );
}