import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updatePosition);

    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-32 h-32 bg-blue-500/30 rounded-full blur-xl pointer-events-none z-[100] transition-transform duration-500 ease-out"
      style={{
        transform: `translate3d(${position.x - 64}px, ${position.y - 64}px, 0)`,
      }}
    />
  );
};

export default CustomCursor;
