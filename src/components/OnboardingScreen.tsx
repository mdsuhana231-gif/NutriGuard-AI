import React from 'react';
import { ShaderBackground } from './ShaderBackground';

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onAlreadyHaveAccount: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onGetStarted,
  onAlreadyHaveAccount,
}) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#fef7ff] px-6 py-10 overflow-hidden select-none">
      {/* Background Shader */}
      <ShaderBackground className="absolute inset-0 w-full h-full opacity-50 mix-blend-multiply" />

      {/* Main Content Card */}
      <main className="w-full max-w-md flex flex-col items-center z-10 text-center">
        {/* Illustration Container */}
        <div className="w-64 h-64 mb-8 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[#ffd6ee] rounded-full blur-2xl opacity-50" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVQKaft8lHtOusqENC2iUuOSGaVGWIsfAmaU3_5NsK_3U7ac3JjmWwG3jO8kNlZk8QcQEXbYG_U1NEf_0o71yHrCJAsCkNm8_xWBfXBnDIdA18A-D-eK7Z2gWT_Y9B1Oxks30jbU2vdHqy9pXn3Gr-u3mD567Q1VfJXQtUKyPuN6gCZKtq4Ee7j92y5ysCH0wXNWZruaX9mH4KIDWWBk67_dOjtSe_lBWy8aXChZEtjsoFLmiHfMOsaQ"
            alt="Wellness Illustration"
            className="w-full h-full object-contain relative z-10 drop-shadow-xl hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Typography */}
        <div className="space-y-3 mb-10">
          <h1 className="font-['DM_Sans'] font-bold text-3xl md:text-4xl tracking-tight text-[#2e1a28] leading-tight">
            Your health. Your supplements. Your awareness.{' '}
            <span className="inline-block animate-bounce text-[#e040a0]">💗</span>
          </h1>
          <p className="font-['DM_Sans'] text-base text-[#604868] max-w-sm mx-auto leading-relaxed">
            Understand what you're taking, track your wellness, and make more
            informed health decisions.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-4 flex flex-col items-center">
          <button
            onClick={onGetStarted}
            className="w-full max-w-xs bg-[#e040a0] hover:bg-[#a02070] text-white font-['DM_Sans'] font-bold text-lg py-4 px-8 rounded-full shadow-[0_8px_24px_rgba(224,64,160,0.25)] hover:shadow-[0_12px_32px_rgba(224,64,160,0.35)] hover:scale-[1.03] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Get Started
            <span
              className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              arrow_forward
            </span>
          </button>

          <button
            onClick={onAlreadyHaveAccount}
            className="font-['DM_Sans'] font-medium text-[#7c52aa] hover:text-[#e040a0] transition-colors py-2 px-4 rounded-full hover:bg-[#f2e8f2]/50 active:scale-95 cursor-pointer text-sm"
          >
            I already have an account
          </button>
        </div>
      </main>

      {/* Decorative Blobs */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-[#7c52aa]/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-[#0096cc]/10 rounded-full blur-3xl -z-10" />
    </div>
  );
};
