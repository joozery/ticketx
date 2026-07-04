import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';

import RecommendedEvents from '@/components/home/RecommendedEvents';
import NewMerchandise from '@/components/home/NewMerchandise';
import UpcomingEvents from '@/components/home/UpcomingEvents';
import NewsAndUpdates from '@/components/home/NewsAndUpdates';
import Newsletter from '@/components/home/Newsletter';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection />



        {/* Recommended Events */}
        <RecommendedEvents />

        {/* New Merchandise */}
        <NewMerchandise />

        {/* Upcoming Events */}
        <UpcomingEvents />

        {/* News and Updates & App Download */}
        <NewsAndUpdates />

        {/* Newsletter Subscription */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
