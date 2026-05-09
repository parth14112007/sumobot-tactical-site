import React from 'react';

const Engineers = () => {
  return (
    <section className="py-xl bg-surface border-b border-outline-variant/20" id="team">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="mb-xl text-center md:text-left">
          <h2 className="font-h2 text-h2 text-primary mb-xs uppercase">Meet the Engineers</h2>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">The minds behind the machine</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          
          {/* Sai Katkate */}
          <div className="glass-card tech-border glow-hover transition-all group overflow-hidden flex flex-col">
            <div className="aspect-square bg-surface-container-high relative overflow-hidden flex items-center justify-center border-b border-outline-variant/30">
              <span className="text-[80px] font-h1 text-primary/40 group-hover:text-primary transition-colors duration-500 group-hover:scale-110">SK</span>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="p-lg flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-md">
                <h3 className="font-h3 text-h3 text-on-surface uppercase">Sai Katkate</h3>
                <span className="font-label-caps text-[10px] text-outline">ENG-01</span>
              </div>
              <p className="text-primary font-label-caps text-label-caps mb-sm">Team Leader</p>
              <p className="text-on-surface-variant text-sm flex-grow">Electronics &amp; Telecommunication Department</p>
            </div>
          </div>

          {/* Parth Makar */}
          <div className="glass-card tech-border glow-hover transition-all group overflow-hidden flex flex-col">
            <div className="aspect-square bg-surface-container-high relative overflow-hidden flex items-center justify-center border-b border-outline-variant/30">
              <span className="text-[80px] font-h1 text-primary/40 group-hover:text-primary transition-colors duration-500 group-hover:scale-110">PM</span>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="p-lg flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-md">
                <h3 className="font-h3 text-h3 text-on-surface uppercase">Parth Makar</h3>
                <span className="font-label-caps text-[10px] text-outline">ENG-02</span>
              </div>
              <p className="text-primary font-label-caps text-label-caps mb-sm">Lead Engineer</p>
              <p className="text-on-surface-variant text-sm flex-grow">Robotics &amp; Automation Department</p>
            </div>
          </div>

          {/* Aditya Pardeshi */}
          <div className="glass-card tech-border glow-hover transition-all group overflow-hidden flex flex-col">
            <div className="aspect-square bg-surface-container-high relative overflow-hidden flex items-center justify-center border-b border-outline-variant/30">
              <span className="text-[80px] font-h1 text-primary/40 group-hover:text-primary transition-colors duration-500 group-hover:scale-110">AP</span>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="p-lg flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-md">
                <h3 className="font-h3 text-h3 text-on-surface uppercase">Aditya Pardeshi</h3>
                <span className="font-label-caps text-[10px] text-outline">ENG-03</span>
              </div>
              <p className="text-primary font-label-caps text-label-caps mb-sm">Software Architect</p>
              <p className="text-on-surface-variant text-sm flex-grow">Computer Science &amp; Design Department</p>
            </div>
          </div>

          {/* Kaivalya Patil */}
          <div className="glass-card tech-border glow-hover transition-all group overflow-hidden flex flex-col">
            <div className="aspect-square bg-surface-container-high relative overflow-hidden flex items-center justify-center border-b border-outline-variant/30">
              <span className="text-[80px] font-h1 text-primary/40 group-hover:text-primary transition-colors duration-500 group-hover:scale-110">KP</span>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="p-lg flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-md">
                <h3 className="font-h3 text-h3 text-on-surface uppercase">Kaivalya Patil</h3>
                <span className="font-label-caps text-[10px] text-outline">ENG-04</span>
              </div>
              <p className="text-primary font-label-caps text-label-caps mb-sm">Systems Integrator</p>
              <p className="text-on-surface-variant text-sm flex-grow">Electronics &amp; Telecommunication Department</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Engineers;
