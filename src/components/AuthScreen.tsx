import React, { useState } from 'react';
import { UserProfile } from '../types';

interface AuthScreenProps {
  onSuccess: (user: UserProfile) => void;
  onBack?: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onSuccess, onBack }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [fullName, setFullName] = useState('Sarah Jenkins');
  const [email, setEmail] = useState('sarah@example.com');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const user: UserProfile = {
        id: 'usr_' + Date.now(),
        name: fullName || 'Sarah Jenkins',
        email: email || 'sarah@example.com',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bJdlSqkPf6ton1MGuxuR_abmpTmoNOCvkYpTDybmgkhtPuk7e2dc3u5hWgCkd24Xav4Wl8V38AOgzmgJqfH1pbbsSYgeo9PJ5p_XTtzOk3VsCuD6DPWm569_JTgDFw7u1LWCsDFvZJTpnII_vRF9CTDrmJbqVlBMwJTxyIIjXU1YOjiV-GfeAyC3YotAPv36EuuABdrtop4QAdbtx6FQU1UUy4qbylLFlXcZWupcXFLGNgmW3w5Lww',
        guardianCode: '482 731',
        role: 'individual',
        connectedGuardians: [],
        pendingRequests: [],
      };
      onSuccess(user);
    }, 1000);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const user: UserProfile = {
        id: 'usr_google_1',
        name: 'Sarah Jenkins',
        email: 'sarah.jenkins@gmail.com',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bJdlSqkPf6ton1MGuxuR_abmpTmoNOCvkYpTDybmgkhtPuk7e2dc3u5hWgCkd24Xav4Wl8V38AOgzmgJqfH1pbbsSYgeo9PJ5p_XTtzOk3VsCuD6DPWm569_JTgDFw7u1LWCsDFvZJTpnII_vRF9CTDrmJbqVlBMwJTxyIIjXU1YOjiV-GfeAyC3YotAPv36EuuABdrtop4QAdbtx6FQU1UUy4qbylLFlXcZWupcXFLGNgmW3w5Lww',
        guardianCode: '482 731',
        role: 'individual',
        connectedGuardians: [],
        pendingRequests: [],
      };
      onSuccess(user);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#fef7ff] text-[#2e1a28] flex flex-col justify-between px-6 py-8 max-w-md mx-auto relative">
      {/* Background Blobs */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#ffd6ee]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-[#eedcff]/60 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="flex items-center justify-between w-full mb-6 z-10">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f2e8f2] text-[#2e1a28] hover:bg-[#ffd6ee] hover:text-[#e040a0] transition-colors active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-xl font-['DM_Sans'] font-black text-[#e040a0] flex items-center gap-1.5">
          <span
            className="material-symbols-outlined text-[#e040a0]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            spa
          </span>
          NutriGuard AI
        </div>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-center z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-['DM_Sans'] font-bold text-[#2e1a28] mb-2 tracking-tight">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-[#604868] text-sm">
            {isLogin
              ? 'Log in to continue your wellness journey.'
              : 'Join us to start your personalized wellness journey.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-[#2e1a28] mb-1.5 ml-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7c52aa]">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full pl-11 pr-4 py-3 bg-[#fbf2fb] border border-[#dcc8e0] rounded-full text-[#2e1a28] placeholder-[#604868]/60 focus:outline-none focus:border-[#e040a0] focus:ring-2 focus:ring-[#ffd6ee] text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#2e1a28] mb-1.5 ml-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7c52aa]">
                <span className="material-symbols-outlined text-xl">mail</span>
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full pl-11 pr-4 py-3 bg-[#fbf2fb] border border-[#dcc8e0] rounded-full text-[#2e1a28] placeholder-[#604868]/60 focus:outline-none focus:border-[#e040a0] focus:ring-2 focus:ring-[#ffd6ee] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2e1a28] mb-1.5 ml-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7c52aa]">
                <span className="material-symbols-outlined text-xl">lock</span>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-3 bg-[#fbf2fb] border border-[#dcc8e0] rounded-full text-[#2e1a28] placeholder-[#604868]/60 focus:outline-none focus:border-[#e040a0] focus:ring-2 focus:ring-[#ffd6ee] text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#604868] hover:text-[#e040a0]"
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-[#2e1a28] mb-1.5 ml-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7c52aa]">
                  <span className="material-symbols-outlined text-xl">lock_reset</span>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-[#fbf2fb] border border-[#dcc8e0] rounded-full text-[#2e1a28] placeholder-[#604868]/60 focus:outline-none focus:border-[#e040a0] focus:ring-2 focus:ring-[#ffd6ee] text-sm"
                />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#e040a0] hover:bg-[#a02070] text-white font-bold text-base py-3.5 px-6 rounded-full shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <span className="material-symbols-outlined animate-spin text-xl">
                  autorenew
                </span>
              ) : (
                <>
                  {isLogin ? 'Log In' : 'Create Account'}
                  <span className="material-symbols-outlined text-xl">arrow_forward</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center mb-5">
          <div className="flex-grow h-px bg-[#dcc8e0]" />
          <span className="px-3 text-xs text-[#604868]">or continue with</span>
          <div className="flex-grow h-px bg-[#dcc8e0]" />
        </div>

        {/* Google Auth Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="w-full bg-[#fbf2fb] border border-[#dcc8e0] text-[#2e1a28] font-bold text-sm py-3 px-6 rounded-full hover:bg-[#f2e8f2] transition-colors flex items-center justify-center gap-3 mb-6 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.79 15.7 17.58V20.34H19.27C21.36 18.42 22.56 15.6 22.56 12.25Z"
              fill="#4285F4"
            />
            <path
              d="M12 23C14.97 23 17.46 22.02 19.27 20.34L15.7 17.58C14.72 18.24 13.47 18.64 12 18.64C9.16 18.64 6.75 16.72 5.88 14.16H2.21V17.01C4.01 20.59 7.71 23 12 23Z"
              fill="#34A853"
            />
            <path
              d="M5.88 14.16C5.66 13.5 5.53 12.77 5.53 12C5.53 11.23 5.66 10.5 5.88 9.84V6.99H2.21C1.47 8.46 1.05 10.17 1.05 12C1.05 13.83 1.47 15.54 2.21 17.01L5.88 14.16Z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.36C13.62 5.36 15.07 5.92 16.22 7.02L19.35 3.89C17.46 2.13 14.97 1.05 12 1.05C7.71 1.05 4.01 3.41 2.21 6.99L5.88 9.84C6.75 7.28 9.16 5.36 12 5.36Z"
              fill="#EA4335"
            />
          </svg>
          Continue with Google
        </button>

        {/* Toggle Mode */}
        <div className="text-center">
          <p className="text-sm text-[#604868]">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#0096cc] font-bold hover:underline"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </main>

      {/* Footer Terms */}
      <footer className="mt-6 pt-3 border-t border-[#dcc8e0]/30 text-center z-10">
        <p className="text-[11px] text-[#604868]">
          By continuing, you agree to our{' '}
          <a href="#" className="underline hover:text-[#e040a0]">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-[#e040a0]">
            Privacy Policy
          </a>
          .
        </p>
      </footer>
    </div>
  );
};
