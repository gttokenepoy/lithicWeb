import React, { useState, useEffect } from 'react';
import { TIMELINE_DATA, ERAS_DESCRIPTION } from '../constants';
import { Era } from '../types';

const Timeline: React.FC = () => {
  const [activeEra, setActiveEra] = useState<Era>(Era.PALEOLITHIC);
  const [isAnimating, setIsAnimating] = useState(true);

  const filteredEvents = TIMELINE_DATA.filter(event => event.era === activeEra);

  useEffect(() => {
    // Trigger animation when era changes
    setIsAnimating(false);
    const timer = setTimeout(() => setIsAnimating(true), 50);
    return () => clearTimeout(timer);
  }, [activeEra]);

  return (
    <section className="min-h-screen pt-24 pb-16 bg-stone-900 relative overflow-hidden">
      {/* Animated Pattern Background - Diagonal Parallax Scroll */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, #d97706 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
            animation: 'patternMove 20s linear infinite'
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #f59e0b 2px, transparent 2px)`,
            backgroundSize: '50px 50px',
            animation: 'patternMoveReverse 30s linear infinite'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-100 mb-4 font-display">Chronology of Man</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          
          <div className="flex justify-center space-x-2 md:space-x-4 mt-8 flex-wrap gap-y-2">
            {Object.values(Era).map((era) => (
              <button
                key={era}
                onClick={() => setActiveEra(era)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border uppercase tracking-wider ${
                  activeEra === era
                    ? 'bg-amber-600 border-amber-600 text-stone-900 shadow-lg scale-105'
                    : 'bg-transparent border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-500'
                }`}
              >
                {era}
              </button>
            ))}
          </div>
          <div
            key={activeEra}
            className={`mt-8 bg-stone-800/30 p-6 rounded-2xl max-w-3xl mx-auto border border-stone-800 transition-all ${
              isAnimating ? 'animate-fade-in' : 'opacity-0'
            }`}
          >
            <p className="text-stone-300 italic text-lg leading-relaxed">
              "{ERAS_DESCRIPTION[activeEra]}"
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div
            key={`line-${activeEra}`}
            className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-stone-800 via-amber-900/50 to-stone-800 transform md:-translate-x-1/2 origin-top ${
              isAnimating ? 'animate-scaleY' : 'scale-y-0'
            }`}
            style={{
              animationDuration: '0.8s'
            }}
          ></div>

          <div className="space-y-16">
            {filteredEvents.map((event, index) => (
              <div
                key={`${activeEra}-${index}`}
                className={`relative flex items-center justify-between md:flex-row ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} ${
                  isAnimating
                    ? 'animate-slideInUp opacity-100'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  animationDelay: isAnimating ? `${index * 150}ms` : '0ms',
                  animationFillMode: 'both'
                }}
              >
                {/* Dot */}
                <div
                  className={`absolute left-4 md:left-1/2 w-5 h-5 bg-amber-500 rounded-full border-4 border-stone-900 transform -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(245,158,11,0.6)] ${
                    isAnimating ? 'animate-scaleIn' : 'scale-0'
                  }`}
                  style={{
                    animationDelay: isAnimating ? `${index * 150 + 100}ms` : '0ms',
                    animationFillMode: 'both'
                  }}
                ></div>

                {/* Content Left (Mobile: All right) */}
                <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
                  <div className={`group p-8 bg-stone-800/40 backdrop-blur-sm rounded-xl border border-stone-700/50 hover:border-amber-500/40 hover:bg-stone-800/60 transition-all duration-300 cursor-default shadow-lg`}>
                    <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-amber-500 uppercase bg-amber-500/10 rounded-sm">
                      {event.year}
                    </span>
                    <h3 className="text-2xl font-bold text-stone-100 mb-3 group-hover:text-amber-400 transition-colors font-display">{event.title}</h3>
                    <p className="text-stone-400 leading-relaxed">{event.description}</p>
                  </div>
                </div>

                {/* Empty Space for alternate side */}
                <div className="hidden md:block md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;