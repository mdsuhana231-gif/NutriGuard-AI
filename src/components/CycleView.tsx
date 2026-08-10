import React, { useState } from 'react';
import { CycleInfo, DailyLog, FlowLevel, MoodType } from '../types';

interface CycleViewProps {
  cycleInfo: CycleInfo;
  dailyLog: DailyLog;
  onSaveLog: (updatedLog: DailyLog) => void;
}

export const CycleView: React.FC<CycleViewProps> = ({
  cycleInfo,
  dailyLog,
  onSaveLog,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(14);
  const [flow, setFlow] = useState<FlowLevel>(dailyLog.flow);
  const [cramps, setCramps] = useState<number>(dailyLog.cramps);
  const [fatigue, setFatigue] = useState<number>(dailyLog.fatigue);
  const [mood, setMood] = useState<MoodType>(dailyLog.mood);
  const [saveToast, setSaveToast] = useState(false);

  const levelLabels = ['None', 'Mild', 'Mod', 'Sev'];

  const handleSave = () => {
    onSaveLog({
      ...dailyLog,
      flow,
      cramps,
      fatigue,
      mood,
    });
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-4xl mx-auto space-y-6">
      {saveToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#e040a0] text-white px-6 py-3 rounded-full shadow-xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-sm">check_circle</span>
          Cycle & Symptom log saved for Day {selectedDay}!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Cycle Overview & Calendar */}
        <div className="space-y-6">
          {/* Cycle Overview Hero */}
          <section className="bg-[#ffffff] rounded-2xl p-6 shadow-[0_4px_16px_rgba(224,64,160,0.1)] relative overflow-hidden text-center border border-[#dcc8e0]/40">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffd6ee] rounded-full opacity-30 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#c8eaff] rounded-full opacity-30 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[#7c52aa] font-medium tracking-wide uppercase text-xs mb-1">
                Current Cycle
              </span>
              <h2 className="text-5xl md:text-6xl font-['DM_Sans'] font-black text-[#e040a0] mb-0.5">
                Day {selectedDay}
              </h2>
              <p className="text-sm text-[#604868] font-medium mb-5">
                {selectedDay === 14 ? 'Ovulation approaching' : 'Follicular Phase'}
              </p>

              {/* Progress Ring */}
              <div className="relative w-44 h-44 mb-3">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-[#f2e8f2]"
                    cx="50"
                    cy="50"
                    r="42"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                  />
                  <circle
                    className="text-[#e040a0] transition-all duration-1000 ease-out"
                    cx="50"
                    cy="50"
                    r="42"
                    fill="transparent"
                    stroke="currentColor"
                    strokeDasharray="264"
                    strokeDashoffset={264 - (264 * selectedDay) / 28}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="material-symbols-outlined text-3xl text-[#e040a0] mb-1"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    spa
                  </span>
                  <span className="text-xs font-bold text-[#604868]">
                    {cycleInfo.fertileDates.includes(selectedDay)
                      ? 'High Chance'
                      : 'Moderate'}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Calendar */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#2e1a28]">September 2023</h3>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-full hover:bg-[#f2e8f2] text-[#604868]">
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <button className="p-1.5 rounded-full hover:bg-[#f2e8f2] text-[#604868]">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[#604868] mb-2">
              <div>S</div>
              <div>M</div>
              <div>T</div>
              <div>W</div>
              <div>T</div>
              <div>F</div>
              <div>S</div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium">
              {/* Previous Month Days */}
              <div className="p-2 text-[#e0d6e0]">27</div>
              <div className="p-2 text-[#e0d6e0]">28</div>
              <div className="p-2 text-[#e0d6e0]">29</div>
              <div className="p-2 text-[#e0d6e0]">30</div>
              <div className="p-2 text-[#e0d6e0]">31</div>

              {/* Current Month Days 1 - 30 */}
              {Array.from({ length: 30 }, (_, i) => i + 1).map((dayNum) => {
                const isPeriod = cycleInfo.periodDates.includes(dayNum);
                const isFertile = cycleInfo.fertileDates.includes(dayNum);
                const isToday = dayNum === selectedDay;

                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDay(dayNum)}
                    className={`p-2 rounded-full relative transition-all cursor-pointer flex flex-col items-center justify-center h-8 w-8 mx-auto ${
                      isToday
                        ? 'bg-[#e040a0] text-white font-bold shadow-[0_2px_8px_rgba(224,64,160,0.4)] scale-110'
                        : 'text-[#2e1a28] hover:bg-[#f2e8f2]'
                    }`}
                  >
                    <span>{dayNum}</span>
                    {/* Period Indicator */}
                    {isPeriod && !isToday && (
                      <span className="absolute bottom-0.5 w-1.5 h-1.5 bg-[#e53e3e] rounded-full" />
                    )}
                    {/* Fertile Indicator */}
                    {isFertile && !isToday && !isPeriod && (
                      <span className="absolute bottom-0.5 w-1.5 h-1.5 bg-[#e040a0] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-[#dcc8e0]/30 text-xs text-[#604868]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#e53e3e] rounded-full block" />
                <span>Period</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#e040a0] rounded-full block" />
                <span>Fertile Window</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Logging Flow & Symptoms */}
        <div className="space-y-6">
          {/* Log Period Flow */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40">
            <h3 className="text-base font-bold text-[#2e1a28] mb-3 flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[#e040a0]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                water_drop
              </span>
              Log Flow
            </h3>

            <div className="grid grid-cols-4 gap-2">
              {(['none', 'light', 'medium', 'heavy'] as FlowLevel[]).map((f) => {
                const isSelected = flow === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFlow(f)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-2 border-[#e040a0] bg-[#ffd6ee]/40 text-[#e040a0] font-bold scale-105 shadow-sm'
                        : 'border-[#dcc8e0] text-[#604868] hover:border-[#e040a0]'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-2xl mb-1 ${
                        f === 'heavy'
                          ? 'text-[#e53e3e]'
                          : f === 'medium'
                          ? 'text-[#e040a0]'
                          : f === 'light'
                          ? 'text-[#80d0f0]'
                          : 'text-[#dcc8e0]'
                      }`}
                      style={{
                        fontVariationSettings: f !== 'none' ? "'FILL' 1" : "'FILL' 0",
                      }}
                    >
                      water_drop
                    </span>
                    <span className="text-xs capitalize">{f}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Symptom Logging */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40 space-y-5">
            <h3 className="text-base font-bold text-[#2e1a28] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#7c52aa]">
                medical_services
              </span>
              Symptoms Today
            </h3>

            {/* Cramps Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#2e1a28] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#7c52aa]">
                    bolt
                  </span>{' '}
                  Cramps
                </label>
                <span className="text-xs text-[#2e1a28] font-bold bg-[#f8eef8] px-2.5 py-0.5 rounded-full border border-[#dcc8e0]">
                  {levelLabels[cramps]}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                value={cramps}
                onChange={(e) => setCramps(parseInt(e.target.value))}
                className="w-full h-2 bg-[#f2e8f2] rounded-full appearance-none cursor-pointer accent-[#e040a0]"
              />
              <div className="flex justify-between text-[10px] text-[#907898]">
                <span>None</span>
                <span>Mild</span>
                <span>Mod</span>
                <span>Sev</span>
              </div>
            </div>

            {/* Fatigue Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#2e1a28] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#0096cc]">
                    bedtime
                  </span>{' '}
                  Fatigue
                </label>
                <span className="text-xs text-[#2e1a28] font-bold bg-[#f8eef8] px-2.5 py-0.5 rounded-full border border-[#dcc8e0]">
                  {levelLabels[fatigue]}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                value={fatigue}
                onChange={(e) => setFatigue(parseInt(e.target.value))}
                className="w-full h-2 bg-[#f2e8f2] rounded-full appearance-none cursor-pointer accent-[#0096cc]"
              />
              <div className="flex justify-between text-[10px] text-[#907898]">
                <span>None</span>
                <span>Mild</span>
                <span>Mod</span>
                <span>Sev</span>
              </div>
            </div>

            {/* Mood Buttons */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#2e1a28] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-[#e040a0]">
                  mood
                </span>{' '}
                Mood
              </label>
              <div className="flex gap-2">
                {(['Calm', 'Sensitive', 'Anxious'] as MoodType[]).map((m) => {
                  const isSelected = mood === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`flex-1 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#7c52aa] text-white shadow-md scale-105'
                          : 'bg-[#f2e8f2] text-[#2e1a28] hover:bg-[#eedcff]'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Save Log Button */}
            <button
              onClick={handleSave}
              className="w-full py-3.5 mt-2 bg-[#e040a0] hover:bg-[#a02070] text-white rounded-full font-bold text-sm shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              Save Log
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
