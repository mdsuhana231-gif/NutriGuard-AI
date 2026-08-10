import React, { useState } from 'react';
import { Supplement } from '../types';

interface SupplementDetailModalProps {
  supplement: Supplement | null;
  onClose: () => void;
  onUpdateSupplement: (updated: Supplement) => void;
}

export const SupplementDetailModal: React.FC<SupplementDetailModalProps> = ({
  supplement,
  onClose,
  onUpdateSupplement,
}) => {
  if (!supplement) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [editedDosage, setEditedDosage] = useState(supplement.dosage);
  const [editedName, setEditedName] = useState(supplement.name);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleSaveEdit = () => {
    onUpdateSupplement({
      ...supplement,
      name: editedName,
      dosage: editedDosage,
    });
    setIsEditing(false);
  };

  const handleShare = () => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2e1a28]/60 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#fef7ff] w-full max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-y-auto flex flex-col relative animate-in fade-in slide-in-from-bottom duration-300">
        {/* Sticky Header Bar inside Modal */}
        <div className="sticky top-0 z-20 bg-[#fef7ff]/90 backdrop-blur-md px-6 py-4 border-b border-[#dcc8e0]/30 flex justify-between items-center">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f2e8f2] hover:bg-[#ffd6ee] flex items-center justify-center text-[#2e1a28] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <span className="font-['DM_Sans'] font-bold text-base text-[#e040a0]">
            NutriGuard AI
          </span>
          <button
            onClick={handleShare}
            className="w-9 h-9 rounded-full bg-[#f8eef8] hover:bg-[#ffd6ee] flex items-center justify-center text-[#e040a0] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">share</span>
          </button>
        </div>

        {/* Share Toast Notification */}
        {showShareToast && (
          <div className="mx-6 mt-3 p-3 bg-[#e040a0] text-white rounded-xl text-xs font-bold text-center shadow-lg animate-bounce">
            Report link copied to clipboard! Share with your healthcare provider.
          </div>
        )}

        <div className="p-6 space-y-6">
          {/* Product Header & Image */}
          <section className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shadow-md shrink-0 bg-[#ece2ec] border border-[#dcc8e0]/40 flex items-center justify-center">
              {supplement.imageUrl ? (
                <img
                  src={supplement.imageUrl}
                  alt={supplement.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-5xl text-[#7c52aa]">
                  pill
                </span>
              )}
            </div>

            <div className="flex-1 space-y-2 w-full">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#ffd6ee] text-[#3d0028] font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                  {supplement.category}
                </span>
                <span className="bg-[#eedcff] text-[#2e2040] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">verified</span>
                  {supplement.type}
                </span>
              </div>

              {isEditing ? (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full px-3 py-1.5 bg-[#ffffff] border border-[#e040a0] rounded-xl text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={editedDosage}
                    onChange={(e) => setEditedDosage(e.target.value)}
                    className="w-full px-3 py-1.5 bg-[#ffffff] border border-[#e040a0] rounded-xl text-xs"
                  />
                  <button
                    onClick={handleSaveEdit}
                    className="bg-[#e040a0] text-white px-4 py-1.5 rounded-full text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-3xl font-['DM_Sans'] font-black text-[#2e1a28] tracking-tight">
                    {supplement.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#604868] leading-relaxed">
                    {supplement.description}
                  </p>
                </>
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-[#e040a0] hover:bg-[#a02070] text-white font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">edit</span>
                  {isEditing ? 'Cancel' : 'Edit Intake'}
                </button>

                <button
                  onClick={handleShare}
                  className="bg-[#f2e8f2] hover:bg-[#eedcff] text-[#2e1a28] font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">share</span>
                  Share Report
                </button>
              </div>
            </div>
          </section>

          {/* Duplicate Detection Alert Banner */}
          {(supplement.duplicateWarnings?.length || supplement.status === 'review') && (
            <section>
              <div className="bg-[#ffe8e8] border border-[#e53e3e]/30 rounded-2xl p-4 flex items-start gap-3.5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#e53e3e] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    warning
                  </span>
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="font-bold text-[#9b1c1c] text-sm">
                    Duplicate Detection
                  </h3>
                  <p className="text-xs text-[#2e1a28]">
                    You are consuming similar active ingredients across multiple
                    products in your current stack.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {supplement.duplicateWarnings?.map((warning, idx) => (
                      <span
                        key={idx}
                        className="bg-[#ffffff] border border-[#e53e3e]/40 text-[#e53e3e] font-bold text-[11px] px-3 py-1 rounded-full flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs">science</span>
                        {warning}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Ingredient Analysis Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold font-['DM_Sans'] text-[#2e1a28]">
                Ingredient Analysis
              </h3>
              <div className="flex gap-3 text-[11px] text-[#604868]">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#0096cc]" /> Low Concern
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b]" /> Review
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {supplement.ingredients.map((ing) => {
                const isWarning = ing.status === 'review' || ing.status === 'warning';

                return (
                  <div
                    key={ing.id}
                    className={`bg-[#ffffff] rounded-2xl p-4 border flex flex-col justify-between relative overflow-hidden shadow-sm hover:shadow-md transition-shadow ${
                      isWarning ? 'border-2 border-[#e53e3e]/40' : 'border-[#dcc8e0]/50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                          isWarning
                            ? 'bg-[#ffe8e8] text-[#e53e3e]'
                            : 'bg-[#c8eaff] text-[#00334d]'
                        }`}
                      >
                        <span className="material-symbols-outlined">
                          {ing.category === 'Vitamin'
                            ? 'light_mode'
                            : ing.name.includes('Iron')
                            ? 'bloodtype'
                            : 'bolt'}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 ${
                          isWarning
                            ? 'bg-[#ffe8e8] text-[#d97706]'
                            : 'bg-[#f2e8f2] text-[#0096cc]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isWarning ? 'bg-[#f59e0b]' : 'bg-[#0096cc]'
                          }`}
                        />
                        {isWarning ? 'Review' : 'Safe'}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-[#2e1a28] flex items-center gap-1">
                        {ing.name}
                        {isWarning && (
                          <span className="material-symbols-outlined text-xs text-[#e53e3e]">
                            info
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-[#604868] mt-0.5 mb-3">
                        {ing.description}
                        {ing.warningReason && (
                          <span className="block text-[#e53e3e] font-bold mt-1">
                            {ing.warningReason}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <div className="bg-[#f8eef8] rounded-xl p-2">
                        <span className="block text-[9px] text-[#604868] uppercase font-bold tracking-wider">
                          Amount
                        </span>
                        <span
                          className={`font-bold text-xs ${
                            isWarning ? 'text-[#e53e3e]' : 'text-[#2e1a28]'
                          }`}
                        >
                          {ing.amount}
                        </span>
                      </div>
                      <div className="bg-[#f8eef8] rounded-xl p-2">
                        <span className="block text-[9px] text-[#604868] uppercase font-bold tracking-wider">
                          Unit
                        </span>
                        <span className="font-bold text-xs text-[#2e1a28]">
                          {ing.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
