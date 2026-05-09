import React, { useEffect, useState } from 'react';

const SystemCheckOverlay = ({ onClose }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 500);
    const timer2 = setTimeout(() => setStep(2), 1200);
    const timer3 = setTimeout(() => setStep(3), 1800);
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div className="glass-card p-xl tech-border min-w-[320px]" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-lg border-b border-outline-variant/30 pb-sm">
          <h2 className="font-h3 text-h3 text-primary">SYSTEM CHECK</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-error transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="flex flex-col gap-md font-label-caps text-label-caps text-on-surface">
          <div className="flex justify-between items-center">
            <span>BATTERY</span>
            {step >= 1 ? <span className="text-primary border border-primary/20 px-2 py-1 bg-primary/10">100%</span> : <span className="text-outline animate-pulse">CHECKING...</span>}
          </div>
          <div className="flex justify-between items-center">
            <span>MOTORS</span>
            {step >= 2 ? <span className="text-primary border border-primary/20 px-2 py-1 bg-primary/10">ONLINE</span> : <span className="text-outline animate-pulse">CHECKING...</span>}
          </div>
          <div className="flex justify-between items-center">
            <span>SENSORS</span>
            {step >= 3 ? <span className="text-primary border border-primary/20 px-2 py-1 bg-primary/10">CALIBRATED</span> : <span className="text-outline animate-pulse">CHECKING...</span>}
          </div>
        </div>
        {step >= 3 && (
          <div className="mt-xl text-center border-t border-outline-variant/30 pt-md">
            <span className="text-error font-h3 text-h3 animate-pulse">ALL SYSTEMS GO</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemCheckOverlay;
