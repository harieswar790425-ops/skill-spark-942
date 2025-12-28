import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import MissionSection from '../components/MissionSection';
import TeamSection from '../components/TeamSection';
import StatsSection from '../components/StatsSection';

export default function About() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <MissionSection />
        <StatsSection />
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}