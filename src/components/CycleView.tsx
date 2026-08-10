import React, { useState } from 'react';
import { PeriodRecord, CycleInfo, FlowLevel, MoodType, SymptomType, SymptomSeverity, SymptomEntry } from '../types';
import {
  formatDisplayDate,
  formatShortDate,
  formatDateISO,
  parseDateISO,
  calculateDurationDays,
  validatePeriodDates,
} from '../utils/cycleUtils';

interface CycleViewProps {
  cycleInfo: CycleInfo;
  periodRecords: PeriodRecord[];
  onSavePeriodRecord: (record: PeriodRecord) => void;
  onDeletePeriodRecord: (recordId: string) => void;
  onSaveDailySymptomLog: (flow: FlowLevel, cramps: number, fatigue: number, mood: MoodType) => void;
}

export const CycleView: React.FC<CycleViewProps> = ({
  cycleInfo,
  periodRecords,
  onSavePeriodRecord,
  onDeletePeriodRecord,
  onSaveDailySymptomLog,
}) => {
  // Calendar View State: Year and Month
  const today = new Date();
  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth()); // 0-11
  const [selectedDateISO, setSelectedDateISO] = useState<string>(formatDateISO(today));

  // Modal State for Log / Edit Period
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<PeriodRecord | null>(null);

  // Form Fields in Modal
  const [formStartDate, setFormStartDate] = useState(formatDateISO(today));
  const [formEndDate, setFormEndDate] = useState(formatDateISO(today));
  const [formFlow, setFormFlow] = useState<FlowLevel>('medium');
  const [formSymptoms, setFormSymptoms] = useState<SymptomEntry[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  // Quick Edit Mode for Start/End Date directly
  const [quickEditType, setQuickEditType] = useState<'start' | 'end' | null>(null);

  // Daily Logging State
  const [dailyFlow, setDailyFlow] = useState<FlowLevel>('medium');
  const [cramps, setCramps] = useState<number>(1);
  const [fatigue, setFatigue] = useState<number>(0);
  const [mood, setMood] = useState<MoodType>('Calm');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const levelLabels = ['None', 'Mild', 'Mod', 'Sev'];
  const symptomTypes: SymptomType[] = [
    'Cramps',
    'Fatigue',
    'Headache',
    'Bloating',
    'Mood changes',
    'Acne',
    'Backache',
    'Tender Breasts',
  ];

  // Calendar Month Navigation
  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleResetToCurrentMonth = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDateISO(formatDateISO(today));
  };

  // Open modal to create new period
  const handleOpenNewPeriodModal = () => {
    const defaultStart = formatDateISO(today);
    const end = new Date(today);
    end.setDate(today.getDate() + 4);

    setEditingRecord(null);
    setFormStartDate(defaultStart);
    setFormEndDate(formatDateISO(end));
    setFormFlow('medium');
    setFormSymptoms([
      { id: 's_' + Date.now() + '_1', type: 'Cramps', severity: 'Mild' },
    ]);
    setFormError(null);
    setIsModalOpen(true);
  };

  // Open modal to edit existing record
  const handleOpenEditRecordModal = (record: PeriodRecord) => {
    setEditingRecord(record);
    setFormStartDate(record.startDate);
    setFormEndDate(record.endDate);
    setFormFlow(record.flow);
    setFormSymptoms(record.symptoms || []);
    setFormError(null);
    setIsModalOpen(true);
  };

  // Direct quick edit for latest period start or end
  const handleOpenQuickEdit = (type: 'start' | 'end') => {
    const latest = periodRecords[0];
    if (latest) {
      handleOpenEditRecordModal(latest);
      setQuickEditType(type);
    } else {
      handleOpenNewPeriodModal();
    }
  };

  // Toggle symptom in modal form
  const handleToggleSymptom = (type: SymptomType) => {
    const exists = formSymptoms.find((s) => s.type === type);
    if (exists) {
      setFormSymptoms((prev) => prev.filter((s) => s.type !== type));
    } else {
      setFormSymptoms((prev) => [
        ...prev,
        { id: 's_' + Date.now() + '_' + type, type, severity: 'Moderate' },
      ]);
    }
  };

  const handleSymptomSeverityChange = (type: SymptomType, severity: SymptomSeverity) => {
    setFormSymptoms((prev) =>
      prev.map((s) => (s.type === type ? { ...s, severity } : s))
    );
  };

  // Save Modal Form
  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    const val = validatePeriodDates(formStartDate, formEndDate);
    if (!val.valid) {
      setFormError(val.error || 'Invalid date range');
      return;
    }

    const recordToSave: PeriodRecord = {
      id: editingRecord ? editingRecord.id : 'period_' + Date.now(),
      startDate: formStartDate,
      endDate: formEndDate,
      flow: formFlow,
      symptoms: formSymptoms,
      createdAt: editingRecord ? editingRecord.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSavePeriodRecord(recordToSave);
    setIsModalOpen(false);
    setQuickEditType(null);
    showToast('Period record updated & cycle predictions recalculated! 🌸');
  };

  // Delete Record
  const handleDeleteRecord = (id: string) => {
    if (confirm('Are you sure you want to delete this period entry?')) {
      onDeletePeriodRecord(id);
      setIsModalOpen(false);
      showToast('Period record deleted.');
    }
  };

  // Toast Helper
  const showToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3500);
  };

  const handleSaveDailyLog = () => {
    onSaveDailySymptomLog(dailyFlow, cramps, fatigue, mood);
    showToast(`Daily symptom log saved for ${formatDisplayDate(selectedDateISO)}!`);
  };

  // Calendar Grid Calculations
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay(); // 0 = Sun
  const monthTitle = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  // Latest Period & Predictions
  const latestPeriod = periodRecords[0];
  const lastPeriodDuration = latestPeriod
    ? calculateDurationDays(latestPeriod.startDate, latestPeriod.endDate)
    : 0;

  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-4xl mx-auto space-y-6">
      {/* Toast Notification */}
      {saveToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#2e1a28] text-white px-6 py-3 rounded-full shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce border border-[#e040a0]">
          <span className="material-symbols-outlined text-[#e040a0] text-sm">check_circle</span>
          {saveToast}
        </div>
      )}

      {/* Primary Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-['DM_Sans'] font-black text-[#2e1a28] tracking-tight">
            Cycle Tracker 🌸
          </h1>
          <p className="text-xs md:text-sm text-[#604868]">
            Real-time menstrual calendar, prediction engine & history logs
          </p>
        </div>

        <button
          onClick={handleOpenNewPeriodModal}
          className="bg-[#e040a0] hover:bg-[#a02070] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-[0_4px_16px_rgba(224,64,160,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">add_circle</span>
          <span>Log Period</span>
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Cycle Status, Actual/Predicted Banner & Interactive Calendar */}
        <div className="space-y-6">
          {/* Hero Cycle Overview */}
          <section className="bg-[#ffffff] rounded-2xl p-6 shadow-[0_4px_16px_rgba(224,64,160,0.1)] relative overflow-hidden text-center border border-[#dcc8e0]/40">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffd6ee] rounded-full opacity-30 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#c8eaff] rounded-full opacity-30 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[#7c52aa] font-bold tracking-wide uppercase text-xs mb-1">
                Current Cycle Status
              </span>
              <h2 className="text-5xl md:text-6xl font-['DM_Sans'] font-black text-[#e040a0] mb-0.5">
                Day {cycleInfo.currentDay}
              </h2>
              <p className="text-sm text-[#604868] font-bold mb-4">
                {cycleInfo.phaseDescription}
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
                    strokeDashoffset={
                      264 - (264 * Math.min(cycleInfo.currentDay, cycleInfo.totalCycleDays)) / cycleInfo.totalCycleDays
                    }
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
                    {cycleInfo.phase}
                  </span>
                  <span className="text-[10px] text-[#907898] font-medium">
                    {cycleInfo.fertileChance} Fertile
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Actual vs Predicted Period Cards */}
          <section className="space-y-3">
            {/* Actual Period Info */}
            <div className="bg-[#ffffff] rounded-2xl p-4 shadow-sm border border-[#f0a0cc]/40 space-y-3">
              <div className="flex justify-between items-center border-b border-[#f2e8f2] pb-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#e040a0]">
                  <span>🌸</span>
                  <span className="uppercase tracking-wider">Actual Period</span>
                </div>
                <button
                  onClick={() => handleOpenQuickEdit('start')}
                  className="text-xs font-bold text-[#7c52aa] hover:text-[#e040a0] bg-[#f2e8f2] hover:bg-[#ffd6ee] px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  Edit
                </button>
              </div>

              {latestPeriod ? (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#604868] block text-[11px]">Period Started</span>
                    <span className="font-bold text-[#2e1a28]">
                      {formatDisplayDate(latestPeriod.startDate)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#604868] block text-[11px]">Period Ended</span>
                    <span className="font-bold text-[#2e1a28]">
                      {formatDisplayDate(latestPeriod.endDate)}
                    </span>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-[#f2e8f2]/60 flex justify-between items-center">
                    <span className="text-[#604868]">Period Duration:</span>
                    <span className="font-bold text-[#e040a0]">{lastPeriodDuration} Days</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-3 space-y-2">
                  <p className="text-xs font-bold text-[#604868]">Start tracking your cycle 🌸</p>
                  <p className="text-[11px] text-[#907898]">Add your first period date to begin tracking your menstrual cycle.</p>
                  <button
                    onClick={handleOpenNewPeriodModal}
                    className="bg-[#e040a0] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm"
                  >
                    Log First Period
                  </button>
                </div>
              )}
            </div>

            {/* Predicted Next Period Info */}
            <div className="bg-gradient-to-r from-[#ffd6ee]/30 via-[#f8eef8] to-[#eedcff]/40 rounded-2xl p-4 shadow-sm border border-[#c8a8e8]/40 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#7c52aa]">
                <span>✨</span>
                <span className="uppercase tracking-wider">Predicted Next Period</span>
              </div>

              {cycleInfo.hasEnoughData && cycleInfo.nextPredictedStart ? (
                <div className="space-y-1.5">
                  <p className="text-base font-bold text-[#2e1a28]">
                    {formatDisplayDate(cycleInfo.nextPredictedStart)}
                  </p>
                  <p className="text-[11px] text-[#604868]">
                    Prediction based on your previous cycle history (avg {cycleInfo.averageCycleLength} days).
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#604868] italic py-1">
                  Not enough cycle history to provide a reliable prediction yet.
                </p>
              )}

              <p className="text-[10px] text-[#907898] border-t border-[#dcc8e0]/40 pt-1.5">
                Period predictions are estimates based on your previous cycle history and may not always be accurate.
              </p>
            </div>
          </section>

          {/* Interactive Menstrual Calendar */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40 space-y-4">
            {/* Calendar Header with Navigation */}
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-[#2e1a28]">{monthTitle}</h3>
                {(viewYear !== today.getFullYear() || viewMonth !== today.getMonth()) && (
                  <button
                    onClick={handleResetToCurrentMonth}
                    className="text-[10px] font-bold text-[#e040a0] hover:underline cursor-pointer"
                  >
                    Return to Today ({today.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevMonth}
                  className="p-1.5 rounded-full hover:bg-[#f2e8f2] text-[#604868] transition-colors cursor-pointer"
                  title="Previous Month"
                >
                  <span className="material-symbols-outlined text-xl">chevron_left</span>
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-1.5 rounded-full hover:bg-[#f2e8f2] text-[#604868] transition-colors cursor-pointer"
                  title="Next Month"
                >
                  <span className="material-symbols-outlined text-xl">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[#604868]">
              <div>S</div>
              <div>M</div>
              <div>T</div>
              <div>W</div>
              <div>T</div>
              <div>F</div>
              <div>S</div>
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium">
              {/* Empty padding cells before 1st of month */}
              {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                <div key={`empty_${idx}`} className="p-2 text-transparent" />
              ))}

              {/* Month Days */}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((dayNum) => {
                const dateObj = new Date(viewYear, viewMonth, dayNum);
                const dateISO = formatDateISO(dateObj);

                const isToday =
                  dateObj.getFullYear() === today.getFullYear() &&
                  dateObj.getMonth() === today.getMonth() &&
                  dateObj.getDate() === today.getDate();

                const isSelected = dateISO === selectedDateISO;

                // Check if date belongs to actual period
                const isActualPeriod = periodRecords.some((r) => {
                  const s = parseDateISO(r.startDate);
                  const e = parseDateISO(r.endDate);
                  return dateObj >= s && dateObj <= e;
                });

                // Check if date matches predicted period
                let isPredictedPeriod = false;
                if (cycleInfo.nextPredictedStart && cycleInfo.nextPredictedEnd) {
                  const ps = parseDateISO(cycleInfo.nextPredictedStart);
                  const pe = parseDateISO(cycleInfo.nextPredictedEnd);
                  isPredictedPeriod = dateObj >= ps && dateObj <= pe;
                }

                // Check fertile window
                const isFertile = cycleInfo.fertileDates.includes(dayNum) &&
                  viewMonth === today.getMonth() &&
                  viewYear === today.getFullYear();

                let cellBg = 'text-[#2e1a28] hover:bg-[#f2e8f2]';
                if (isActualPeriod) {
                  cellBg = 'bg-[#e040a0] text-white font-bold shadow-sm';
                } else if (isPredictedPeriod) {
                  cellBg = 'bg-[#ffd6ee] text-[#3d0028] font-bold border border-dashed border-[#e040a0]';
                }

                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDateISO(dateISO)}
                    className={`p-1.5 rounded-full relative transition-all cursor-pointer flex flex-col items-center justify-center h-8 w-8 mx-auto text-xs ${cellBg} ${
                      isSelected ? 'ring-2 ring-[#7c52aa] scale-110' : ''
                    } ${isToday && !isActualPeriod ? 'border-2 border-[#e040a0] font-black' : ''}`}
                    title={`${formatDisplayDate(dateISO)} ${
                      isActualPeriod ? '(Actual Period)' : isPredictedPeriod ? '(Predicted Period)' : ''
                    }`}
                  >
                    <span>{dayNum}</span>

                    {/* Fertile Dot */}
                    {isFertile && !isActualPeriod && !isPredictedPeriod && (
                      <span className="absolute bottom-0.5 w-1.5 h-1.5 bg-[#7c52aa] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-3 border-t border-[#dcc8e0]/30 text-xs text-[#604868]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#e040a0] rounded-full block" />
                <span>🌸 Actual Period</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#ffd6ee] border border-dashed border-[#e040a0] rounded-full block" />
                <span>✨ Predicted Period</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#7c52aa] rounded-full block" />
                <span>Fertile Window</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: History List, Symptom Logger & Timeline */}
        <div className="space-y-6">
          {/* Cycle History Section */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-['DM_Sans'] font-bold text-base text-[#2e1a28] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7c52aa]">history</span>
                Cycle History
              </h3>
              <button
                onClick={handleOpenNewPeriodModal}
                className="text-xs font-bold text-[#e040a0] hover:underline cursor-pointer"
              >
                + Add Period
              </button>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {periodRecords.length > 0 ? (
                periodRecords.map((record) => {
                  const duration = calculateDurationDays(record.startDate, record.endDate);
                  return (
                    <div
                      key={record.id}
                      className="p-3.5 bg-[#f8eef8] rounded-xl border border-[#dcc8e0]/40 flex items-center justify-between gap-3 hover:border-[#e040a0] transition-colors"
                    >
                      <div className="space-y-1 flex-1">
                        <p className="font-bold text-xs text-[#2e1a28] flex items-center gap-1.5">
                          <span>🌸</span>
                          <span>
                            {formatShortDate(record.startDate)} – {formatDisplayDate(record.endDate)}
                          </span>
                        </p>
                        <p className="text-[11px] text-[#604868] flex items-center gap-2">
                          <span>Duration: <strong>{duration} days</strong></span>
                          <span>•</span>
                          <span className="capitalize">Flow: <strong>{record.flow}</strong></span>
                        </p>

                        {/* Symptoms tags */}
                        {record.symptoms && record.symptoms.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {record.symptoms.map((s) => (
                              <span
                                key={s.id}
                                className="bg-[#ffffff] text-[#7c52aa] px-2 py-0.5 rounded-md text-[10px] font-bold border border-[#dcc8e0]"
                              >
                                {s.type} ({s.severity})
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenEditRecordModal(record)}
                        className="p-2 text-[#7c52aa] hover:text-[#e040a0] hover:bg-[#ffd6ee] rounded-full transition-colors cursor-pointer shrink-0"
                        title="Edit historical cycle entry"
                      >
                        <span className="material-symbols-outlined text-base">edit</span>
                      </button>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-[#604868] text-center py-4">
                  No previous cycle history logged.
                </p>
              )}
            </div>
          </section>

          {/* Daily Flow & Symptoms Logger */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40 space-y-4">
            <h3 className="font-bold text-base text-[#2e1a28] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#e040a0]">edit_calendar</span>
              Daily Log for {formatShortDate(selectedDateISO)}
            </h3>

            {/* Daily Flow Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#604868]">Flow Level</label>
              <div className="grid grid-cols-4 gap-2">
                {(['none', 'light', 'medium', 'heavy'] as FlowLevel[]).map((f) => {
                  const isSelected = dailyFlow === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setDailyFlow(f)}
                      className={`py-2 px-1 rounded-xl border text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        isSelected
                          ? 'border-2 border-[#e040a0] bg-[#ffd6ee]/50 text-[#e040a0]'
                          : 'border-[#dcc8e0] text-[#604868] hover:border-[#e040a0]'
                      }`}
                    >
                      <span className="capitalize">{f}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cramps Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#2e1a28]">Cramps Severity</span>
                <span className="bg-[#f8eef8] px-2 py-0.5 rounded-full text-[#7c52aa] font-bold">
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
            </div>

            {/* Fatigue Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#2e1a28]">Fatigue Level</span>
                <span className="bg-[#f8eef8] px-2 py-0.5 rounded-full text-[#0096cc] font-bold">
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
            </div>

            {/* Mood Buttons */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#604868]">Mood</label>
              <div className="flex gap-2">
                {(['Calm', 'Sensitive', 'Anxious', 'Energetic', 'Tired'] as MoodType[]).map((m) => {
                  const isSelected = mood === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`flex-1 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#7c52aa] text-white shadow-sm'
                          : 'bg-[#f2e8f2] text-[#2e1a28] hover:bg-[#eedcff]'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleSaveDailyLog}
              className="w-full py-3 bg-[#e040a0] hover:bg-[#a02070] text-white rounded-full font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Save Daily Log
            </button>
          </section>

          {/* Health Timeline Card */}
          <section className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_16px_rgba(224,64,160,0.1)] border border-[#dcc8e0]/40 space-y-3">
            <h3 className="font-bold text-base text-[#2e1a28] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#7c52aa]">timeline</span>
              Health Timeline
            </h3>

            <div className="pl-3 border-l-2 border-[#e040a0] space-y-3 text-xs">
              {latestPeriod && (
                <>
                  <div>
                    <span className="font-bold text-[#2e1a28]">
                      {formatDisplayDate(latestPeriod.startDate)}
                    </span>
                    <p className="text-[#604868]">🌸 Period started</p>
                  </div>
                  <div>
                    <span className="font-bold text-[#2e1a28]">
                      {formatDisplayDate(latestPeriod.endDate)}
                    </span>
                    <p className="text-[#604868]">🌸 Period ended</p>
                  </div>
                </>
              )}

              {cycleInfo.nextPredictedStart && (
                <div>
                  <span className="font-bold text-[#7c52aa]">
                    {formatDisplayDate(cycleInfo.nextPredictedStart)}
                  </span>
                  <p className="text-[#604868]">✨ Predicted next period start</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Edit / Add Period Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2e1a28]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#ffffff] rounded-3xl p-6 max-w-md w-full shadow-2xl border border-[#dcc8e0] space-y-5 my-8">
            <div className="flex justify-between items-center border-b border-[#f2e8f2] pb-3">
              <h3 className="font-['DM_Sans'] font-bold text-lg text-[#2e1a28]">
                {editingRecord ? 'Edit Period Entry' : 'Log New Period 🌸'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#907898] hover:text-[#2e1a28] p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Error Banner */}
            {formError && (
              <div className="bg-[#ffe8e8] text-[#9b1c1c] p-3 rounded-xl text-xs font-bold border border-[#e53e3e]/30 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">error</span>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveModal} className="space-y-4 text-xs">
              {/* Start Date */}
              <div className="space-y-1">
                <label className="block font-bold text-[#2e1a28]">
                  When did your period start?
                </label>
                <input
                  type="date"
                  value={formStartDate}
                  onChange={(e) => {
                    setFormStartDate(e.target.value);
                    setFormError(null);
                  }}
                  className="w-full p-3 bg-[#f8eef8] border border-[#dcc8e0] rounded-xl font-bold text-[#2e1a28] focus:outline-none focus:border-[#e040a0]"
                  required
                />
              </div>

              {/* End Date */}
              <div className="space-y-1">
                <label className="block font-bold text-[#2e1a28]">
                  When did your period end?
                </label>
                <input
                  type="date"
                  value={formEndDate}
                  onChange={(e) => {
                    setFormEndDate(e.target.value);
                    setFormError(null);
                  }}
                  className="w-full p-3 bg-[#f8eef8] border border-[#dcc8e0] rounded-xl font-bold text-[#2e1a28] focus:outline-none focus:border-[#e040a0]"
                  required
                />
              </div>

              {/* Flow Level */}
              <div className="space-y-1.5">
                <label className="block font-bold text-[#2e1a28]">Flow Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['light', 'medium', 'heavy'] as FlowLevel[]).map((f) => (
                    <button
                      type="button"
                      key={f}
                      onClick={() => setFormFlow(f)}
                      className={`py-2 rounded-xl font-bold capitalize transition-all cursor-pointer ${
                        formFlow === f
                          ? 'bg-[#e040a0] text-white shadow-sm'
                          : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#ffd6ee]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Symptoms */}
              <div className="space-y-2">
                <label className="block font-bold text-[#2e1a28]">Symptoms Recorded</label>
                <div className="flex flex-wrap gap-1.5">
                  {symptomTypes.map((st) => {
                    const active = formSymptoms.find((s) => s.type === st);
                    return (
                      <button
                        type="button"
                        key={st}
                        onClick={() => handleToggleSymptom(st)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#7c52aa] text-white shadow-sm'
                            : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#eedcff]'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>

                {/* Severity Adjusters for Active Symptoms */}
                {formSymptoms.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#f2e8f2]">
                    <span className="font-bold text-[#604868] text-[11px]">Symptom Severity:</span>
                    {formSymptoms.map((s) => (
                      <div key={s.type} className="flex items-center justify-between bg-[#f8eef8] p-2 rounded-xl">
                        <span className="font-bold text-[#2e1a28]">{s.type}</span>
                        <div className="flex gap-1">
                          {(['Mild', 'Moderate', 'Severe'] as SymptomSeverity[]).map((sev) => (
                            <button
                              type="button"
                              key={sev}
                              onClick={() => handleSymptomSeverityChange(s.type, sev)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                                s.severity === sev
                                  ? 'bg-[#e040a0] text-white'
                                  : 'bg-[#ffffff] text-[#604868]'
                              }`}
                            >
                              {sev}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-3 border-t border-[#f2e8f2]">
                {editingRecord && (
                  <button
                    type="button"
                    onClick={() => handleDeleteRecord(editingRecord.id)}
                    className="bg-[#ffe8e8] hover:bg-[#f8d0d0] text-[#e53e3e] px-4 py-3 rounded-full font-bold cursor-pointer transition-colors"
                  >
                    Delete
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-[#f2e8f2] hover:bg-[#e8dce8] text-[#2e1a28] py-3 rounded-full font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#e040a0] hover:bg-[#a02070] text-white py-3 rounded-full font-bold shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  Save Period
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
