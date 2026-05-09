import React from 'react';
import TiltCard from './TiltCard';

const HardwareSpecs = () => {
  return (
    <section className="py-xl bg-surface border-b border-outline-variant/20" id="hardware-specs">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="mb-xl">
          <h2 className="font-h2 text-h2 text-primary mb-xs uppercase">Hardware Specs</h2>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Core Mechanical &amp; Electronic Components</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          
          {/* Microcontroller */}
          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">memory</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">MCU-01</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">ESP32 Brain</h3>
            <p className="text-on-surface-variant mb-md">The central controller managing all high-level logic, Wi-Fi connectivity, and sensor fusion processing.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Architecture</span>
                <span className="text-on-surface uppercase">Xtensa 32-bit</span>
              </div>
            </div>
          </TiltCard>

          {/* Motors */}
          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">settings_input_component</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">PWR-M</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">High-Torque Johnson Motors</h3>
            <p className="text-on-surface-variant mb-md">Precision-engineered brushed DC motors delivering rapid acceleration and maximum torque for aggressive ring dominance.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Speed</span>
                <span className="text-on-surface uppercase">300 RPM</span>
              </div>
            </div>
          </TiltCard>

          {/* Motor Driver */}
          <TiltCard className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl">developer_board</span>
              <span className="font-label-caps text-[10px] text-outline uppercase">DRV-15D</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">SmartElex 15D Smart Driver</h3>
            <p className="text-on-surface-variant mb-md">High-current dual motor driver allowing precise speed and directional control for instantaneous combat maneuvers.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary uppercase">Capacity</span>
                <span className="text-on-surface uppercase">15A Continuous</span>
              </div>
            </div>
          </TiltCard>

        </div>
      </div>
    </section>
  );
};

export default HardwareSpecs;
