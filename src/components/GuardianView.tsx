import React, { useState } from 'react';
import { UserProfile, Supplement, CycleInfo, AccessLog, GuardianConnection } from '../types';

interface GuardianViewProps {
  user: UserProfile;
  supplements: Supplement[];
  cycleInfo: CycleInfo;
  accessLogs: AccessLog[];
  onApproveRequest: (reqId: string) => void;
  onDeclineRequest: (reqId: string) => void;
  onConnectCodeSubmit: (code: string) => void;
  onRoleToggle: () => void;
}

export const GuardianView: React.FC<GuardianViewProps> = ({
  user,
  supplements,
  cycleInfo,
  accessLogs,
  onApproveRequest,
  onDeclineRequest,
  onConnectCodeSubmit,
  onRoleToggle,
}) => {
  const [enteredCode, setEditedCode] = useState('');
  const [copiedCodeToast, setCopyToast] = useState(false);
  const [connectMessage, setConnectMessage] = useState('');

  const isGuardianMode = user.role === 'guardian';

  const handleCopyLink = () => {
    navigator.clipboard?.writeText?.(`https://nutriguard.app/connect?code=${user.guardianCode}`);
    setCopyToast(true);
    setTimeout(() => setCopyToast(false), 2500);
  };

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enteredCode.trim()) return;
    onConnectCodeSubmit(enteredCode);
    setConnectMessage(`Connection request sent for code ${enteredCode}!`);
    setEditedCode('');
    setTimeout(() => setConnectMessage(''), 3000);
  };

  if (isGuardianMode) {
    // GUARDIAN DASHBOARD VIEW ("Sarah's Wellness 💗")
    return (
      <div className="pt-20 pb-28 px-4 md:px-8 max-w-4xl mx-auto space-y-6">
        {/* Mode Switcher Banner */}
        <div className="bg-[#eedcff] text-[#2e2040] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm border border-[#c8a8e8]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7c52aa] text-white flex items-center justify-center font-bold">
              <span className="material-symbols-outlined">shield_person</span>
            </div>
            <div>
              <p className="font-bold text-sm text-[#2e1a28]">Guardian Mode Active</p>
              <p className="text-xs text-[#604868]">
                Monitoring {user.name}'s nutritional intake and menstrual safety.
              </p>
            </div>
          </div>
          <button
            onClick={onRoleToggle}
            className="bg-[#ffffff] hover:bg-[#f2e8f2] text-[#7c52aa] px-4 py-2 rounded-full text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            Switch to Individual View
          </button>
        </div>

        {/* Safety Overview Banner */}
        <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_20px_rgba(124,82,170,0.12)] flex items-center gap-4 border border-[#dcc8e0]/40">
          <div className="w-12 h-12 rounded-full bg-[#e8f5e9] text-[#2e7d32] flex items-center justify-center shrink-0 shadow-sm">
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
          </div>
          <div>
            <h2 className="font-['DM_Sans'] font-bold text-base text-[#2e1a28]">
              Safety Overview
            </h2>
            <p className="text-[#604868] text-xs md:text-sm mt-0.5">
              All systems normal. 🟢 No urgent alerts reported in the last 24 hours.
            </p>
          </div>
        </section>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Supplement Status Bento Card */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.08)] border border-[#dcc8e0]/40 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['DM_Sans'] font-bold text-base text-[#e040a0] flex items-center gap-2">
                <span className="material-symbols-outlined">pill</span>
                Supplement Status
              </h3>
              <span className="bg-[#c8eaff] text-[#005580] px-3 py-0.5 rounded-full text-xs font-bold">
                Active
              </span>
            </div>

            <div className="space-y-2.5">
              {supplements.slice(0, 2).map((supp) => {
                const isRisk = supp.status === 'review' || supp.status === 'warning';
                return (
                  <div
                    key={supp.id}
                    className="flex items-center justify-between p-3 bg-[#f8eef8] rounded-xl border border-[#dcc8e0]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#eedcff] text-[#7c52aa] flex items-center justify-center">
                        <span className="material-symbols-outlined text-lg">
                          medication
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-xs text-[#2e1a28]">{supp.name}</p>
                        <p className="text-[11px] text-[#604868]">
                          {supp.takenToday ? 'Taken 2h ago' : 'Due in 4h'}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                        isRisk
                          ? 'bg-[#fef3c7] text-[#b45309]'
                          : 'bg-[#e8f5e9] text-[#2e7d32]'
                      }`}
                    >
                      {isRisk ? 'Monitor' : 'Low Risk'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Menstrual Health Summary Bento Card */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(124,82,170,0.08)] border border-[#dcc8e0]/40 space-y-4 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-28 h-28 bg-[#7c52aa]/10 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between relative z-10">
              <h3 className="font-['DM_Sans'] font-bold text-base text-[#7c52aa] flex items-center gap-2">
                <span className="material-symbols-outlined">cycle</span>
                Menstrual Health
              </h3>
            </div>

            <div className="relative z-10 space-y-3">
              <div className="flex items-end gap-2">
                <span className="text-3xl font-['DM_Sans'] font-black text-[#2e1a28]">
                  Day {cycleInfo.currentDay}
                </span>
                <span className="text-xs text-[#604868] pb-1">of cycle</span>
              </div>

              <div className="w-full bg-[#f2e8f2] h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#e040a0] to-[#7c52aa] h-full rounded-full"
                  style={{ width: '50%' }}
                />
              </div>

              <div className="flex justify-between text-xs text-[#604868]">
                <span>Follicular Phase</span>
                <span className="font-bold text-[#e040a0]">Ovulation approaching</span>
              </div>

              <div className="p-2.5 bg-[#ffd6ee]/30 rounded-xl text-xs text-[#2e1a28]">
                Trend: Regular cycles maintained for the last 3 months. No anomalies
                detected.
              </div>
            </div>
          </section>
        </div>

        {/* Access History Log */}
        <section className="space-y-3">
          <h3 className="font-['DM_Sans'] font-bold text-base text-[#2e1a28]">
            Access History
          </h3>
          <div className="bg-[#ffffff] rounded-2xl shadow-sm border border-[#dcc8e0]/40 overflow-hidden divide-y divide-[#f2e8f2]">
            {accessLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#c8eaff] text-[#00334d] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-sm">
                      {log.type === 'access'
                        ? 'login'
                        : log.type === 'sync'
                        ? 'sync'
                        : 'warning'}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#2e1a28]">{log.title}</p>
                    <p className="text-[11px] text-[#604868]">{log.description}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[#907898] whitespace-nowrap">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // INDIVIDUAL CONNECT GUARDIAN VIEW
  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-lg mx-auto space-y-6">
      {copiedCodeToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#e040a0] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-lg animate-bounce">
          Invitation link copied to clipboard!
        </div>
      )}

      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl md:text-3xl font-['DM_Sans'] font-bold text-[#2e1a28]">
          Connect a Guardian 💗
        </h1>
        <p className="text-xs md:text-sm text-[#604868]">
          Give a trusted friend or family member access to support your nutritional
          journey.
        </p>
      </div>

      {/* Connection Code Card */}
      <div className="bg-[#ffffff] rounded-3xl p-6 shadow-[0_4px_20px_rgba(224,64,160,0.15)] text-center border border-[#dcc8e0]/40 space-y-5">
        <p className="text-xs font-bold text-[#604868] uppercase tracking-wider">
          Your Guardian Code
        </p>

        <div className="flex justify-center items-center gap-3">
          <span className="text-4xl sm:text-5xl font-['DM_Sans'] font-black text-[#e040a0] tracking-widest">
            {user.guardianCode}
          </span>
        </div>

        {/* QR Code Placeholder */}
        <div className="w-40 h-40 mx-auto bg-[#ece2ec] rounded-2xl flex items-center justify-center border border-[#dcc8e0]/50">
          <span className="material-symbols-outlined text-6xl text-[#907898]">
            qr_code_2
          </span>
        </div>

        {/* Share Button */}
        <button
          onClick={handleCopyLink}
          className="w-full bg-[#e040a0] hover:bg-[#a02070] text-white rounded-full py-3.5 font-bold text-base shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">share</span>
          Share invitation link
        </button>
      </div>

      {/* Connect as a Guardian input form */}
      <form
        onSubmit={handleConnectSubmit}
        className="bg-[#f8eef8] p-4 rounded-2xl border border-[#dcc8e0]/50 space-y-3"
      >
        <label className="block text-xs font-bold text-[#2e1a28]">
          Have a friend's code? Connect as their Guardian:
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. 918 234"
            value={enteredCode}
            onChange={(e) => setEditedCode(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-[#ffffff] border border-[#dcc8e0] rounded-full text-xs font-bold"
          />
          <button
            type="submit"
            className="bg-[#7c52aa] text-white px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer hover:bg-[#4a3068]"
          >
            Connect
          </button>
        </div>
        {connectMessage && (
          <p className="text-xs font-bold text-[#e040a0]">{connectMessage}</p>
        )}
      </form>

      {/* How it Works 3-Step Timeline */}
      <div className="pl-4 border-l-2 border-[#f080c0] relative space-y-5 my-6">
        <div className="relative">
          <div className="absolute -left-[23px] top-0 bg-[#e040a0] text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
            1
          </div>
          <h4 className="font-bold text-sm text-[#2e1a28]">Share Code</h4>
          <p className="text-xs text-[#604868]">
            Send the code or link to your intended Guardian.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[23px] top-0 bg-[#f2e8f2] text-[#7c52aa] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold border-2 border-[#fef7ff]">
            2
          </div>
          <h4 className="font-bold text-sm text-[#2e1a28]">Guardian Enters Code</h4>
          <p className="text-xs text-[#604868]">
            They download NutriGuard AI and input the connection code.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[23px] top-0 bg-[#f2e8f2] text-[#7c52aa] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold border-2 border-[#fef7ff]">
            3
          </div>
          <h4 className="font-bold text-sm text-[#2e1a28]">You Approve</h4>
          <p className="text-xs text-[#604868]">
            Confirm their access request in your app.
          </p>
        </div>
      </div>

      {/* Pending Access Request Banner */}
      {user.pendingRequests.length > 0 && (
        <div className="space-y-3">
          {user.pendingRequests.map((req) => (
            <div
              key={req.id}
              className="bg-[#eedcff] text-[#2e2040] rounded-2xl p-4 shadow-[0_4px_16px_rgba(124,82,170,0.2)] flex items-start gap-3.5 border border-[#c8a8e8]/50"
            >
              <div className="bg-[#fef7ff] rounded-full p-2 text-[#7c52aa] shrink-0">
                <span className="material-symbols-outlined">shield_person</span>
              </div>
              <div className="flex-1 space-y-2">
                <h5 className="font-bold text-sm text-[#2e1a28]">
                  Approve {req.guardianName}'s request?
                </h5>
                <p className="text-xs opacity-90 text-[#604868]">
                  {req.guardianName} wants to connect as your Guardian. This gives
                  them view access to your cycles and supplement safety reports.
                </p>
                <div className="flex gap-2.5 pt-1">
                  <button
                    onClick={() => onDeclineRequest(req.id)}
                    className="bg-[#ffffff] text-[#7c52aa] px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer hover:bg-[#f2e8f2]"
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => onApproveRequest(req.id)}
                    className="bg-[#7c52aa] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm cursor-pointer hover:bg-[#4a3068]"
                  >
                    Approve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
