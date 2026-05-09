import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const BotFollower = () => {
  const [gazeAngle, setGazeAngle] = useState(0);
  const [isHoveringCTA, setIsHoveringCTA] = useState(false);
  const [isBotVisible, setIsBotVisible] = useState(false);

  const cursorX = useSpring(0, { stiffness: 100, damping: 25, mass: 1.5 });
  const cursorY = useSpring(0, { stiffness: 100, damping: 25, mass: 1.5 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isBotVisible) setIsBotVisible(true);

      const targetX = e.clientX;
      const targetY = e.clientY;

      const dx = targetX - cursorX.get();
      const dy = targetY - cursorY.get();

      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      setGazeAngle(angle + 90);

      cursorX.set(targetX);
      cursorY.set(targetY);

      const target = e.target;
      if (target.closest('.battle-ready-btn') || target.closest('[data-cta="true"]')) {
        setIsHoveringCTA(true);
      } else {
        setIsHoveringCTA(false);
      }
    };

    const handleMouseLeave = () => {
      setIsBotVisible(false);
    }

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, isBotVisible]);

  if (!isBotVisible) return null;

  return (
    <div className="fixed top-0 left-0 w-[100vw] h-[100vh] pointer-events-none z-[9999]">
      <motion.div
        className="absolute top-0 left-0"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      >
        <div className="relative w-[80px] h-[80px] drop-shadow-[0_0_15px_rgba(172,199,255,0.4)]">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              transform: `rotate(${gazeAngle}deg)`,
              transition: 'transform 0.1s ease-out'
            }}
            className="w-full h-full drop-shadow-xl"
          >
            <path d="M20 40 L50 20 L80 40 L80 70 L50 90 L20 70 Z" fill="#1A1F2C" stroke="#ACC7FF" strokeWidth="2" />
            <path d="M35 45 L50 35 L65 45 L65 65 L50 75 L35 65 Z" fill="#0D1117" stroke="#ACC7FF" strokeWidth="1" strokeOpacity="0.5" />

            <circle cx="40" cy="30" r="4" fill={isHoveringCTA ? "#00F0FF" : "#ACC7FF"} className="transition-colors duration-300" />
            <circle cx="60" cy="30" r="4" fill={isHoveringCTA ? "#00F0FF" : "#ACC7FF"} className="transition-colors duration-300" />

            {isHoveringCTA && (
              <>
                <circle cx="40" cy="30" r="8" fill="#00F0FF" opacity="0.4" className="animate-pulse" />
                <circle cx="60" cy="30" r="8" fill="#00F0FF" opacity="0.4" className="animate-pulse" />
              </>
            )}
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export default BotFollower;
