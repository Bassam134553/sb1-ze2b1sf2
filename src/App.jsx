import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for better perceived performance
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading ? (
        <div className="fixed inset-0 bg-primary-dark flex items-center justify-center z-50">
          <div className="text-white text-2xl md:text-4xl font-heading">
            <span className="inline-block animate-pulse">Lakeside Barber & Co.</span>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col">
          <Header />
          <main>
            <Hero />
            <Services />
            <Gallery />
            <Booking />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </AnimatePresence>
  );
}

export default App;