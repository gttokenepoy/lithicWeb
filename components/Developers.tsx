
import React from 'react';
import { DEVELOPERS } from '../constants';

const Developers: React.FC = () => {

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, dev: typeof DEVELOPERS[0]) => {
    const target = e.target as HTMLImageElement;
    const currentSrc = target.src;
    
    // Logic:
    // 1. Initially tries local path (/DevImages/...)
    // 2. If that fails, tries unavatar using Facebook username
    // 3. If that fails (or returns default broken image), falls back to UI Avatars

    // Extract username from FB URL
    // e.g., https://www.facebook.com/username or https://www.facebook.com/username#
    const fbUsername = dev.facebookUrl?.split('/').pop()?.replace('#', '');
    const unavatarUrl = fbUsername ? `https://unavatar.io/facebook/${fbUsername}` : null;

    if (currentSrc.includes('DevImages') && unavatarUrl) {
      // Step 2: Try Web version
      target.src = unavatarUrl;
    } else {
      // Step 3: Fallback to initials
      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(dev.name)}&background=1c1917&color=d97706&size=128`;
    }
  };

  return (
    <section className="min-h-screen pt-24 pb-16 bg-stone-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-800/30 via-stone-900 to-stone-900 pointer-events-none"></div>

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
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-100 mb-6 tracking-tight font-display">
            The Excavation Team
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            The modern minds behind this digital reconstruction of history.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEVELOPERS.map((dev, index) => {
            const CardContent = () => (
              <>
                <div className="flex-shrink-0 relative">
                  <div className="w-20 h-20 rounded-full bg-stone-900 border-2 border-stone-600 flex items-center justify-center overflow-hidden group-hover:border-amber-500 transition-colors duration-300 shadow-lg">
                    <img
                      src={dev.imageUrl}
                      alt={dev.name}
                      className="w-full h-full object-cover transition-all duration-300"
                      onError={(e) => handleImageError(e, dev)}
                    />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-stone-100 font-bold group-hover:text-amber-400 transition-colors truncate pr-2 text-lg">
                      {dev.name}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-500 uppercase tracking-wider font-bold group-hover:text-amber-500/80 transition-colors truncate mb-3">
                    {dev.role}
                  </p>
                  
                  {dev.facebookUrl && (
                     <div className="flex items-center text-stone-600 text-xs group-hover:text-amber-600 transition-colors">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">View Profile</span>
                     </div>
                  )}
                </div>
              </>
            );

            return (
              dev.facebookUrl ? (
                <a 
                  key={index}
                  href={dev.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-stone-800/40 border border-stone-700/50 rounded-2xl p-6 hover:bg-stone-800 hover:border-amber-700/50 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex items-center space-x-5 cursor-pointer backdrop-blur-sm"
                >
                  <CardContent />
                </a>
              ) : (
                <div 
                  key={index}
                  className="group bg-stone-800/40 border border-stone-700/50 rounded-2xl p-6 hover:bg-stone-800 hover:border-amber-700/50 transition-all duration-300 flex items-center space-x-5 cursor-default backdrop-blur-sm"
                >
                  <CardContent />
                </div>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Developers;