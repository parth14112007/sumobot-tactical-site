import React from 'react';

const Hero = ({ onBattleReady, onViewSchematics }) => {
  return (
    <section className="relative min-h-[870px] flex items-center overflow-hidden dot-grid">
      <div className="max-w-7xl mx-auto px-margin grid grid-cols-1 lg:grid-cols-2 gap-xl items-center w-full">
        <div className="z-10">
          <div className="inline-block border-l-4 border-primary pl-md mb-md">
            <span className="font-label-caps text-label-caps text-primary block">DESIGNATION: APEX SUMO</span>
            <span className="font-label-caps text-label-caps text-on-surface-variant">SERIAL NO: PLT-2024-X1</span>
          </div>
          <h1 className="font-h1 text-h1 text-on-surface mb-md">STRIKE WITH PRECISION</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-xl">
            Engineered for the aggressive demands of the Sumobot ring. Autonomous decision-making at microsecond intervals powered by custom Platypus-OS.
          </p>
          <div className="flex flex-wrap gap-md">
            <button onClick={onBattleReady} className="battle-ready-btn bg-primary text-on-primary font-h3 text-h3 px-xl py-md">
              BATTLE READY
            </button>
            <button onClick={onViewSchematics} className="border border-on-surface/20 hover:border-primary px-xl py-md font-h3 text-h3 transition-colors">
              VIEW SCHEMATICS
            </button>
          </div>
        </div>
        <div className="relative lg:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-none blur-[120px]"></div>
          <img 
            alt="Team Platypus Sumobot" 
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_0_50px_rgba(172,199,255,0.2)]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyRDqjZW5aRMvzFBxfcgkDiTggpXZBh3KYNPURo6KIszxgsrJeUZz23FwmzEVZHeJnk_djJJYTLzyMBkRmT7WQNJEqivhskzueuBxwixpAhtuAhFmAkhtO4bqz7pHdVuOIS8z-JVZa35uPhdvS8xYFOHSvgXlvj6jPYnNM6XY1oXF7iYnwAyibF2FY3fxbtttZS3PL-HYha9ZqGAVCNPr-hazUaVehawpmEZSR8olrvRqKQpRxLuyT_oGNbRz68s_aSI-2VnP-6BM"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
