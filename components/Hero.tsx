import React, { useState, useEffect } from 'react';
import { View } from '../types';

interface HeroProps {
  onNavigate: (view: View) => void;
}

const HERO_IMAGES = [
  "/HeroImages/stone-age-1.jpg",
  "/HeroImages/stone-age-2.jpg",
  "/HeroImages/stone-age-3.jpg",
  "/HeroImages/stone-age-4.png"
];

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  // Randomize starting image on page load
  const [currentImageIndex, setCurrentImageIndex] = useState(() =>
    Math.floor(Math.random() * HERO_IMAGES.length)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-950">
      {/* Background Image Slideshow */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            style={{ zIndex: index === currentImageIndex ? 1 : 0 }}
          >
            <img
              src={image}
              alt={`Stone Age Scene ${index + 1}`}
              className="w-full h-full object-cover filter saturate-50 contrast-125"
              style={{ opacity: 0.5 }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-900/60 to-stone-950/90" style={{ zIndex: 2 }}></div>

        {/* Animated Dust Particles Effect Simulation */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl animate-pulse" style={{ zIndex: 3 }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-stone-700/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s', zIndex: 3 }}></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-5xl md:text-8xl font-black text-stone-100 mb-6 tracking-tight leading-tight drop-shadow-2xl">
          THE AGE OF <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">STONE</span>
        </h1>
        <p className="text-lg md:text-2xl text-stone-300 mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
          Journey back 3.4 million years. Explore the dawn of humanity, the mastery of fire, and the birth of civilization.
        </p>

        <button
          onClick={() => onNavigate('TIMELINE')}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-stone-900 bg-amber-500 rounded-sm overflow-hidden transition-all duration-300 hover:bg-amber-400 focus:outline-none shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
        >
          <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-stone-100 rounded-full group-hover:w-80 group-hover:h-80 opacity-20"></span>
          <span className="relative flex items-center font-display font-bold tracking-widest">
            BEGIN EXPEDITION
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
};

export default Hero;