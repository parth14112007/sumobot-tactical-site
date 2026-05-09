import React from 'react';
import TiltCard from './TiltCard';

const CombatLogic = () => {
  return (
    <section className="py-xl bg-surface-container-low border-b border-outline-variant/20" id="combat-logic">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="mb-xl">
          <h2 className="font-h2 text-h2 text-primary mb-xs uppercase">Combat Logic</h2>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Autonomous Behavioral Programming</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">search</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">PROC-01</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Search &amp; Rotate</h3>
            <p className="text-on-surface-variant mb-md">Continuous ring scanning using multi-spectral infrared and ultrasonic arrays to identify opponent coordinates.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Scan Frequency</span>
                <span className="text-on-surface uppercase">120Hz</span>
              </div>
            </div>
          </TiltCard>

          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">bolt</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">PROC-02</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Attack Charge</h3>
            <p className="text-on-surface-variant mb-md">Instantaneous transition to high-torque drive mode for explosive straight-line acceleration upon target lock-on.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Engagement Delay</span>
                <span className="text-on-surface uppercase">0.05s</span>
              </div>
            </div>
          </TiltCard>

          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">boundary_map</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">PROC-03</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Edge Avoidance</h3>
            <p className="text-on-surface-variant mb-md">Highest priority interrupt logic utilizing floor-facing sensors to prevent ring exit during high-speed maneuvers.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Margin</span>
                <span className="text-on-surface uppercase">5.0cm</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default CombatLogic;
