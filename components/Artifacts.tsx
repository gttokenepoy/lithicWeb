import React, { useState } from 'react';
import { ARTIFACTS } from '../constants';
import { Artifact } from '../types';

const Artifacts: React.FC = () => {
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  return (
    <section className="min-h-screen pt-24 pb-16 bg-stone-950 relative overflow-hidden">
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
          <h2 className="text-3xl md:text-5xl font-bold text-stone-100 mb-4 font-display">Relics of the Past</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">Tools, art, and items of daily life that survived millennia to tell us their stories.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTIFACTS.map((artifact) => (
            <div 
              key={artifact.id}
              onClick={() => setSelectedArtifact(artifact)}
              className="group relative bg-stone-900 rounded-xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] transition-all duration-500 cursor-pointer border border-stone-800 hover:border-amber-900/50"
            >
              <div className="aspect-w-4 aspect-h-3 overflow-hidden bg-stone-800">
                <img 
                  src={artifact.imageUrl} 
                  alt={artifact.name}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // Fallback if local image not found
                    target.src = 'https://placehold.co/600x400/292524/a8a29e?text=Artifact+Image+Missing';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-90"></div>
              </div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex justify-between items-end mb-1">
                    <p className="text-xs text-amber-500 font-bold tracking-widest uppercase">{artifact.era}</p>
                    <svg className="w-5 h-5 text-stone-600 group-hover:text-amber-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:translate-x-1 transition-transform duration-300 font-display">{artifact.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay with Animated Pattern */}
      {selectedArtifact && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-300" onClick={() => setSelectedArtifact(null)}>
          {/* Animated Diamond/Dot Pattern Background - Diagonal Parallax Scroll */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle, #d97706 1px, transparent 1px)`,
                backgroundSize: '30px 30px',
                animation: 'patternMove 20s linear infinite'
              }}
            />
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle, #f59e0b 2px, transparent 2px)`,
                backgroundSize: '50px 50px',
                animation: 'patternMoveReverse 30s linear infinite'
              }}
            />
          </div>

          <div
            className="bg-stone-900 rounded-2xl max-w-4xl w-full border border-stone-700 overflow-hidden shadow-2xl transform transition-all animate-fade-in flex flex-col md:flex-row max-h-[90vh] relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:w-1/2 relative bg-stone-800">
               <img 
                src={selectedArtifact.imageUrl} 
                alt={selectedArtifact.name}
                className="w-full h-64 md:h-full object-cover"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/600x400/292524/a8a29e?text=Artifact+Image+Missing';
                  }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent md:hidden"></div>
            </div>
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-amber-900/30 text-amber-500 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-900/50">
                      {selectedArtifact.era}
                  </span>
                  <button onClick={() => setSelectedArtifact(null)} className="text-stone-500 hover:text-stone-200 transition-colors p-1 hover:bg-stone-800 rounded-full">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-stone-100 mb-6 font-display">{selectedArtifact.name}</h3>
              <div className="space-y-6 text-stone-300">
                  <div>
                      <h4 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">Description</h4>
                      <p className="leading-relaxed text-lg">{selectedArtifact.description}</p>
                  </div>
                  <div className="p-4 bg-stone-800/50 rounded-lg border border-stone-800">
                      <h4 className="text-sm font-semibold text-amber-600 uppercase tracking-wide mb-1">Primary Use</h4>
                      <p className="text-stone-200 font-medium">{selectedArtifact.use}</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Artifacts;