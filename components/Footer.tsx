import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 py-12 border-t border-stone-900 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-xl font-bold text-amber-500 tracking-widest mb-4">LITHIC</h3>
        <p className="text-stone-500 mb-8 max-w-md mx-auto">
          A digital exploration of humanity's first footsteps. Powered by modern technology to understand ancient history.
        </p>
        <div className="text-stone-600 text-sm">
          &copy; {new Date().getFullYear()} Lithic. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;