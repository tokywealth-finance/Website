import React, { useState, useEffect } from 'react';

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        setProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      id="scroll-progress-container"
      className="fixed left-0 right-0 h-[3px] bg-white/5 z-50 pointer-events-none transition-all duration-300"
      style={{ top: '40px' }}
    >
      <div 
        id="scroll-progress-bar"
        className="h-full bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,1)] transition-all duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
