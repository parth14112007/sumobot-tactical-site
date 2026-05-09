import React from 'react';

const TechnicalSpecs = () => {
  return (
    <section className="py-xl bg-surface-container-low border-y border-outline-variant/20" id="specs">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="flex items-end justify-between mb-xl">
          <div>
            <h2 className="font-h2 text-h2 text-primary mb-xs">SYSTEM SPECS</h2>
            <p className="font-label-caps text-label-caps text-on-surface-variant">HARDWARE ARCHITECTURE V4.0</p>
          </div>
          <div className="text-right hidden md:block">
            <span className="font-label-caps text-[10px] text-outline">EST. 2026</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl" data-icon="memory">memory</span>
              <span className="font-label-caps text-[10px] text-outline">MCU-01</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">ESP32 Brain</h3>
            <p className="text-on-surface-variant mb-md">High-performance dual-core microcontroller orchestrating all robot logic with ultra-low latency response times.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary">PROCESSING</span>
                <span className="text-on-surface">32-BIT</span>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl" data-icon="settings_input_component">settings_input_component</span>
              <span className="font-label-caps text-[10px] text-outline">DAT-04</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Johnson Motors (300 RPM)</h3>
            <p className="text-on-surface-variant mb-md">Brute force 300 RPM motors providing unstoppable pushing power and rapid translational acceleration.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary">SPEED</span>
                <span className="text-on-surface">300 RPM</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-lg tech-border glow-hover transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <span className="material-symbols-outlined text-primary text-4xl" data-icon="developer_board">developer_board</span>
              <span className="font-label-caps text-[10px] text-outline">DRV-15</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">SmartElex 15D Driver</h3>
            <p className="text-on-surface-variant mb-md">Robust 15-Amp driver handling immense power delivery to motors without risking thermal overload.</p>
            <div className="pt-md border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[11px] font-label-caps">
                <span className="text-primary">RATING</span>
                <span className="text-on-surface">15 AMPS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSpecs;
