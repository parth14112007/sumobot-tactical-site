import React from 'react';

const Header = ({ onBattleReady }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <nav className="flex justify-between items-center w-full px-lg py-md max-w-7xl mx-auto">
        <div className="font-h2 text-h2 tracking-tighter text-primary">TEAM PLATYPUS</div>
        <div className="hidden md:flex gap-lg items-center">
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors" href="#specs">Specs</a>
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors" href="#gallery">Gallery</a>
          <a className="text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-colors" href="#team">Team</a>
        </div>
        <button onClick={onBattleReady} className="battle-ready-btn bg-primary-container text-on-primary-container font-label-caps text-label-caps px-lg py-sm">
          BATTLE READY
        </button>
      </nav>
    </header>
  );
};

export default Header;
