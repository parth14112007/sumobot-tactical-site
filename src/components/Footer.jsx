import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20 py-xl mt-xl">
      <div className="max-w-7xl mx-auto px-margin flex flex-col md:flex-row justify-between items-center gap-lg w-full">
        <div className="flex flex-col gap-sm items-center md:items-start text-center md:text-left">
          <div className="font-h3 text-h3 text-primary">TEAM PLATYPUS</div>
          <p className="font-body-md text-body-md text-on-surface-variant opacity-60">
            © 2026 TEAM PLATYPUS ROBOTICS. ALL SYSTEMS OPERATIONAL.
          </p>
          <p className="font-label-caps text-[10px] tracking-widest text-on-surface-variant opacity-40 mt-1 max-w-md">
            ESTABLISHED: 2026 | K. K. WAGH INSTITUTE OF ENGINEERING EDUCATION &amp; RESEARCH
          </p>
        </div>
        <div className="flex gap-lg">
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors hover:opacity-80" href="#specs">Specs</a>
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors hover:opacity-80" href="#gallery">Gallery</a>
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors hover:opacity-80" href="#team">Team</a>
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors hover:opacity-80" href="#">Contact</a>
        </div>
        <div className="flex gap-md">
          <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors" data-icon="terminal">terminal</span>
          <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors" data-icon="monitoring">monitoring</span>
          <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors" data-icon="hub">hub</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
