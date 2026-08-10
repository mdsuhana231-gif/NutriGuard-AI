import React, { useEffect } from 'react';
import { ShaderBackground } from './ShaderBackground';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#fef7ff] overflow-hidden select-none">
      {/* WebGL Shader Background */}
      <ShaderBackground className="absolute inset-0 w-full h-full opacity-60 mix-blend-multiply" />

      {/* Floating hearts and flowers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span
          className="material-symbols-outlined absolute text-[#e040a0] opacity-70 animate-bounce"
          style={{
            top: '20%',
            left: '15%',
            fontSize: '28px',
            animationDuration: '3s',
            fontVariationSettings: "'FILL' 1",
          }}
        >
          favorite
        </span>
        <span
          className="material-symbols-outlined absolute text-[#7c52aa] opacity-60 animate-pulse"
          style={{ top: '65%', left: '75%', fontSize: '24px' }}
        >
          spa
        </span>
        <span
          className="material-symbols-outlined absolute text-[#0096cc] opacity-70 animate-bounce"
          style={{
            top: '25%',
            left: '80%',
            fontSize: '32px',
            animationDuration: '4s',
            fontVariationSettings: "'FILL' 1",
          }}
        >
          favorite
        </span>
        <span
          className="material-symbols-outlined absolute text-[#f0a0cc] opacity-80"
          style={{ top: '70%', left: '25%', fontSize: '20px' }}
        >
          local_florist
        </span>
        <span
          className="material-symbols-outlined absolute text-[#e040a0] opacity-80 animate-ping"
          style={{ top: '30%', left: '60%', fontSize: '14px' }}
        >
          auto_awesome
        </span>
      </div>

      {/* Main Logo Container */}
      <div
        onClick={onComplete}
        className="relative z-10 flex flex-col items-center cursor-pointer transform hover:scale-105 transition-transform duration-300"
      >
        {/* Shield / Health Logo Icon */}
        <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#e040a0]/20 rounded-full blur-2xl animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#e040a0] to-[#7c52aa] rounded-full shadow-[0_8px_32px_rgba(224,64,160,0.3)] flex items-center justify-center p-1">
            <div className="w-full h-full bg-[#fef7ff] rounded-full flex items-center justify-center border-4 border-transparent bg-clip-padding">
              <span
                className="material-symbols-outlined text-6xl text-[#e040a0]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                health_and_safety
              </span>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl md:text-6xl font-['DM_Sans'] font-black text-[#e040a0] tracking-tight leading-tight text-center drop-shadow-[0_0_20px_rgba(224,64,160,0.3)]">
          NutriGuard AI
        </h1>

        {/* Bouncy Loading Dots */}
        <div className="mt-8 flex items-center space-x-2">
          <div
            className="w-2.5 h-2.5 rounded-full bg-[#7c52aa] animate-bounce"
            style={{ animationDelay: '0s' }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full bg-[#0096cc] animate-bounce"
            style={{ animationDelay: '0.15s' }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full bg-[#e040a0] animate-bounce"
            style={{ animationDelay: '0.3s' }}
          />
        </div>
      </div>
    </div>
  );
};
