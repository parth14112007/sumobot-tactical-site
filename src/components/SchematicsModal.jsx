import React from 'react';

const SchematicsModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/90 backdrop-blur-md p-md" onClick={onClose}>
      <div className="glass-card tech-border max-w-5xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-md border-b border-outline-variant/30">
          <div>
            <h2 className="font-h3 text-h3 text-primary">INTERNAL SCHEMATICS</h2>
            <p className="font-label-caps text-label-caps text-on-surface-variant">SERIAL NO: PLT-2024-X1</p>
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-error transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>
        <div className="p-md overflow-auto flex-grow flex justify-center items-center bg-surface-container-lowest">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHr4qINQDXC3CZjdnUD7mfznW-DAylCoZik7-LYsnZkbsc4JADiuqwfVcZQryEBbeS5FNGiocQa4RQ5QSkk78x4D3Mcyji6RtckksuWsrvsBEvVQUpdRl3LkXS5_QZVsYXxV95FWf3GiXbXigpiPmZgARaXimXzDdrO-t8AzyKlzRVRcSEm1Zn4qVZYNZfjornTTdONzjWgvCwPMSFlI2E9kdwfoYhd-kT0lLZO7iqjBZTaV-JzgCNfUO012ca7bB0Tqx7HHPVrNQ" 
            alt="Circuit Board Schematics" 
            className="max-w-full h-auto object-contain border border-primary/20 glow-hover"
          />
        </div>
      </div>
    </div>
  );
};

export default SchematicsModal;
