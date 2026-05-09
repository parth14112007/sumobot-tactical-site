import React from 'react';

const Mission = () => {
  return (
    <section className="py-xl bg-surface-bright dot-grid">
      <div className="max-w-4xl mx-auto px-margin text-center">
        <span className="material-symbols-outlined text-primary text-5xl mb-md" data-icon="rocket_launch">rocket_launch</span>
        <h2 className="font-h2 text-h2 text-on-surface mb-lg tracking-tight">DOMINATING THE RING</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
          Team Platypus is a collective of engineers and designers dedicated to pushing the boundaries of autonomous robotics. Our mission is to combine aerospace-grade precision with cutting-edge AI to create a Sumobot that doesn't just compete—it dominates. We believe in kinetic precision, modular architecture, and the relentless pursuit of speed.
        </p>
        <div className="mt-xl grid grid-cols-2 md:grid-cols-4 gap-lg">
          <div>
            <div className="text-primary font-h2 text-h2">12</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">FIRST PLACES</div>
          </div>
          <div>
            <div className="text-primary font-h2 text-h2">2.4k</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">LINES OF CODE</div>
          </div>
          <div>
            <div className="text-primary font-h2 text-h2">99.8%</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">UPTIME</div>
          </div>
          <div>
            <div className="text-primary font-h2 text-h2">0.2s</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">REACTION TIME</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
