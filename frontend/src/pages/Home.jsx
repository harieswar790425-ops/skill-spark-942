import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import FeaturedCourses from '../components/FeaturedCourses';
import ValueProposition from '../components/ValueProposition';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ValueProposition />
        <FeaturedCourses />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}