import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactHero from '../components/ContactHero';
import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';
import MapSection from '../components/MapSection';

export default function Contact() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
        <MapSection />
      </main>
      <Footer />
    </>
  );
}