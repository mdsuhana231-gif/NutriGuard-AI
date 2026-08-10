import React from 'react';
import { Supplement, CycleInfo, UserProfile } from '../types';

interface HomeViewProps {
  user: UserProfile;
  supplements: Supplement[];
  cycleInfo: CycleInfo;
  onNavigateTab: (tab: string) => void;
  onOpenSupplementDetail: (supp: Supplement) => void;
  onToggleTaken: (suppId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  supplements,
  cycleInfo,
  onNavigateTab,
  onOpenSupplementDetail,
  onToggleTaken,
}) => {
  const takenCount = supplements.filter((s) => s.takenToday).length;
  const totalCount = supplements.length;
  const takenPercent = Math.round((takenCount / (totalCount || 1)) * 100);

  const reviewCount = supplements.filter((s) => s.status === 'review' || s.status === 'warning').length;

  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-4xl mx-auto space-y-6">
      {/* Greeting Section */}
      <section className="space-y-1">
        <h1 className="font-['DM_Sans'] font-black text-2xl md:text-3xl text-[#2e1a28] tracking-tight">
          Good morning, {user.name.split(' ')[0]} <span className="text-[#e040a0]">💗</span>
        </h1>
        <p className="font-['DM_Sans'] text-sm md:text-base text-[#604868]">
          Here's your wellness overview.
        </p>
      </section>

      {/* Bento Grid: Today's Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Supplements Bento Card */}
        <div
          onClick={() => onNavigateTab('supps')}
          className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] hover:shadow-[0_8px_24px_rgba(224,64,160,0.2)] hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between border border-[#dcc8e0]/40 h-36"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-['DM_Sans'] font-bold text-base text-[#7c52aa]">
              Supplements
            </h3>
            <div className="w-8 h-8 rounded-full bg-[#eedcff] flex items-center justify-center text-[#7c52aa]">
              <span className="material-symbols-outlined text-lg">pill</span>
            </div>
          </div>
          <div>
            <p className="font-['DM_Sans'] font-black text-2xl md:text-3xl text-[#2e1a28]">
              {takenCount} <span className="text-sm font-medium text-[#604868]">/ {totalCount} Taken</span>
            </p>
            <div className="w-full bg-[#f2e8f2] h-2 rounded-full mt-2.5 overflow-hidden">
              <div
                className="bg-[#7c52aa] h-full rounded-full transition-all duration-500"
                style={{ width: `${takenPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cycle Day Bento Card */}
        <div
          onClick={() => onNavigateTab('cycle')}
          className="bg-[#ffd6ee] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] hover:shadow-[0_8px_24px_rgba(224,64,160,0.2)] hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between border border-[#f0a0cc]/40 h-36"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-['DM_Sans'] font-bold text-base text-[#3d0028]">
              Cycle
            </h3>
            <div className="w-8 h-8 rounded-full bg-[#e040a0]/20 flex items-center justify-center text-[#e040a0]">
              <span
                className="material-symbols-outlined text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                water_drop
              </span>
            </div>
          </div>
          <div>
            <p className="font-['DM_Sans'] font-black text-2xl md:text-3xl text-[#3d0028]">
              Day {cycleInfo.currentDay}
            </p>
            <p className="font-['DM_Sans'] text-xs md:text-sm text-[#a02070] font-bold mt-1">
              {cycleInfo.phaseDescription}
            </p>
          </div>
        </div>

        {/* Alerts Bento Card */}
        <div
          onClick={() => onNavigateTab('insights')}
          className="bg-[#c8eaff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,150,204,0.15)] hover:shadow-[0_8px_24px_rgba(0,150,204,0.25)] hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between border border-[#80d0f0]/40 h-36"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-['DM_Sans'] font-bold text-base text-[#00334d]">
              Alerts
            </h3>
            <div className="w-8 h-8 rounded-full bg-[#0096cc]/20 flex items-center justify-center text-[#0096cc]">
              <span
                className="material-symbols-outlined text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                warning
              </span>
            </div>
          </div>
          <div>
            <p className="font-['DM_Sans'] font-black text-2xl md:text-3xl text-[#00334d]">
              {reviewCount} <span className="text-xs font-medium opacity-80">Action</span>
            </p>
            <p className="font-['DM_Sans'] text-xs text-[#005580] font-bold mt-1">
              {reviewCount > 0 ? 'Interaction detected' : 'All clear'}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-3">
        <h3 className="font-['DM_Sans'] font-bold text-lg text-[#2e1a28]">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <button
            onClick={() => onNavigateTab('supps')}
            className="bg-[#e040a0] hover:bg-[#a02070] text-white rounded-2xl py-3.5 px-4 font-bold text-sm shadow-[0_4px_16px_rgba(224,64,160,0.3)] hover:scale-[1.03] active:scale-95 transition-all flex flex-col items-center gap-1.5 justify-center h-24 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">barcode_scanner</span>
            <span>Scan Supp</span>
          </button>

          <button
            onClick={() => onNavigateTab('insights')}
            className="bg-[#7c52aa] hover:bg-[#4a3068] text-white rounded-2xl py-3.5 px-4 font-bold text-sm shadow-[0_4px_16px_rgba(124,82,170,0.3)] hover:scale-[1.03] active:scale-95 transition-all flex flex-col items-center gap-1.5 justify-center h-24 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">sync_problem</span>
            <span>Check Interaction</span>
          </button>

          <button
            onClick={() => onNavigateTab('cycle')}
            className="bg-[#ffffff] hover:bg-[#fbf2fb] border-2 border-[#dcc8e0] text-[#2e1a28] rounded-2xl py-3.5 px-4 font-bold text-sm shadow-sm hover:scale-[1.03] active:scale-95 transition-all flex flex-col items-center gap-1.5 justify-center h-24 col-span-2 sm:col-span-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl text-[#e040a0]">
              edit_calendar
            </span>
            <span>Track Period</span>
          </button>
        </div>
      </section>

      {/* Current Routine List */}
      <section className="space-y-3">
        <div className="flex justify-between items-end">
          <h3 className="font-['DM_Sans'] font-bold text-lg text-[#2e1a28]">
            Current Routine
          </h3>
          <button
            onClick={() => onNavigateTab('supps')}
            className="text-[#0096cc] font-bold text-xs hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="space-y-3">
          {supplements.map((supp) => {
            const isReview = supp.status === 'review' || supp.status === 'warning';

            return (
              <div
                key={supp.id}
                className={`bg-[#ffffff] rounded-2xl p-4 flex items-center justify-between shadow-[0_4px_16px_rgba(224,64,160,0.08)] hover:shadow-[0_8px_20px_rgba(224,64,160,0.15)] hover:-translate-y-0.5 transition-all border ${
                  isReview ? 'border-l-4 border-l-[#f59e0b] border-[#dcc8e0]/40' : 'border-[#dcc8e0]/40'
                }`}
              >
                <div
                  onClick={() => onOpenSupplementDetail(supp)}
                  className="flex items-center gap-3.5 flex-1 cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#f2e8f2] flex items-center justify-center shrink-0 text-[#7c52aa]">
                    <span className="material-symbols-outlined text-2xl">
                      {supp.category === 'PROTEIN' ? 'sports_gymnastics' : 'medication'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#2e1a28] flex items-center gap-1.5">
                      {supp.name}
                      {isReview && (
                        <span className="material-symbols-outlined text-xs text-[#f59e0b]">
                          warning
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-[#604868]">{supp.dosage}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Status Pill */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                      isReview
                        ? 'bg-[#ffe8e8] text-[#9b1c1c] border border-[#f59e0b]/30'
                        : 'bg-[#e8f5e9] text-[#2e7d32]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isReview ? 'bg-[#f59e0b]' : 'bg-[#10b981]'
                      }`}
                    />
                    {isReview ? 'Review' : 'Safe'}
                  </span>

                  {/* Toggle Check Button */}
                  <button
                    onClick={() => onToggleTaken(supp.id)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      supp.takenToday
                        ? 'bg-[#e040a0] text-white shadow-sm'
                        : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#ffd6ee] hover:text-[#e040a0]'
                    }`}
                    title={supp.takenToday ? 'Mark as not taken' : 'Mark as taken today'}
                  >
                    <span className="material-symbols-outlined text-lg">
                      {supp.takenToday ? 'check' : 'add'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
