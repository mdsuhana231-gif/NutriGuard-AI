import React, { useState, useRef } from 'react';
import { Supplement } from '../types';

interface SuppsViewProps {
  recentScans: Supplement[];
  onOpenSupplementDetail: (supp: Supplement) => void;
  onAddNewSupplement: (newSupp: Supplement) => void;
}

export const SuppsView: React.FC<SuppsViewProps> = ({
  recentScans,
  onOpenSupplementDetail,
  onAddNewSupplement,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setAnalysisStatus('Reading image & contacting Gemini AI...');

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;

        try {
          const response = await fetch('/api/gemini/analyze-label', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              imageBase64: base64Data,
              mimeType: file.type || 'image/jpeg',
              textPrompt: `Scanned label file: ${file.name}`,
            }),
          });

          const result = await response.json();
          if (result.success && result.product) {
            const parsed = result.product;
            const newSupp: Supplement = {
              id: 'supp_' + Date.now(),
              name: parsed.name || 'Scanned Supplement',
              brand: parsed.brand || 'Scanned Brand',
              category: parsed.category || 'SUPPLEMENT',
              type: parsed.type || 'Daily Use',
              dosage: parsed.dosage || '1 Dose',
              description: parsed.description || 'Analyzed via Gemini AI',
              status: parsed.status || 'safe',
              takenToday: false,
              duplicateWarnings: parsed.duplicateWarnings || [],
              ingredients: parsed.ingredients || [],
              imageUrl: base64Data,
            };

            onAddNewSupplement(newSupp);
            onOpenSupplementDetail(newSupp);
          }
        } catch (err) {
          console.error('Error calling label analysis API:', err);
        } finally {
          setIsAnalyzing(false);
          setAnalysisStatus('');
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Error reading file:', err);
      setIsAnalyzing(false);
    }
  };

  const triggerSampleScan = async (sampleName: string) => {
    setIsAnalyzing(true);
    setAnalysisStatus(`Analyzing ${sampleName} with Gemini AI...`);

    try {
      const response = await fetch('/api/gemini/analyze-label', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          textPrompt: sampleName,
        }),
      });

      const result = await response.json();
      if (result.success && result.product) {
        const parsed = result.product;
        const newSupp: Supplement = {
          id: 'supp_' + Date.now(),
          name: parsed.name || sampleName,
          brand: parsed.brand || 'NutriGuard',
          category: parsed.category || 'SUPPLEMENT',
          type: parsed.type || 'Daily Use',
          dosage: parsed.dosage || '1 Capsule • Daily',
          description: parsed.description || 'AI analyzed supplement profile',
          status: parsed.status || 'safe',
          takenToday: false,
          duplicateWarnings: parsed.duplicateWarnings || [],
          ingredients: parsed.ingredients || [],
          imageUrl:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCRfBRrHUan7G6kne4S9iHok3UoFWDHs53pQA4AsCHk2hAB0VQUZjoSloOOhRxxltP1fYeh8wAJHprYJ714zxDjcjRjnTdwexR2Z7CeIxYhugyJq2lh5MPRL7z8ak6Z60OajOc020cnyFSFYZ7rkzhKMjpziIuYlaJfVephOF7WXfRCAjgK4bdXxnoPko-4OlCQOcF2CtS55AtQzissO0hO7oC7yF-yjbQIOKuLSriG26wFj1QRZjTWJQ',
        };

        onAddNewSupplement(newSupp);
        onOpenSupplementDetail(newSupp);
      }
    } catch (err) {
      console.error('Sample scan error:', err);
    } finally {
      setIsAnalyzing(false);
      setAnalysisStatus('');
    }
  };

  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-lg mx-auto space-y-6">
      {/* Hidden File Input for Real Label Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Header Text */}
      <div className="space-y-1 text-left">
        <h1 className="text-2xl md:text-3xl font-['DM_Sans'] font-bold text-[#2e1a28] tracking-tight">
          Let's check <br />
          <span className="text-[#e040a0] relative inline-block">
            what's inside
            <svg
              className="absolute -bottom-1 left-0 w-full h-2.5 text-[#ffd6ee] -z-10"
              preserveAspectRatio="none"
              viewBox="0 0 100 10"
            >
              <path
                d="M0 5 Q 50 10 100 5"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
          </span>{' '}
          💗
        </h1>
        <p className="text-[#604868] text-xs md:text-sm font-medium">
          Scan a label or barcode to analyze ingredients instantly.
        </p>
      </div>

      {/* Scanner Viewfinder Area */}
      <div className="relative group">
        <div className="absolute -inset-2 bg-gradient-to-r from-[#ffd6ee] to-[#eedcff] rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />

        <div className="relative w-full h-72 md:h-80 bg-[#f8eef8] rounded-[2rem] shadow-[0_8px_32px_rgba(224,64,160,0.15)] overflow-hidden border border-[#dcc8e0]/40 flex items-center justify-center">
          {/* Simulated Camera Feed Background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2vQlxTNQNLTdMcKHycrRH2dbUWBjVdD44T15eINbRSKvktL9LZ-te5TdH_bUCMQ1fmiPSW4dRCBzQn8of5u2Cda19K6ld8fh6fooSnub8ezQ9GaA90IzeQqDz5oEv8AkatdCiK1FyJ70yiSGrqlIHqjIpXU24m-qIagSN-8AU1B0roLZhkEiOYQ-kBVaWDio9ycP6LY49O7p_3zJ7L8sOYohvYEqsZ7Q6ito1tUt9fR_uIqRmAZmvnw')",
            }}
          />

          {/* Viewfinder UI Reticles */}
          <div className="relative w-56 h-56 md:w-64 md:h-64 border-2 border-[#e040a0]/30 rounded-3xl flex items-center justify-center">
            {/* Corner reticles */}
            <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-[#e040a0] rounded-tl-2xl" />
            <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-[#e040a0] rounded-tr-2xl" />
            <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-[#e040a0] rounded-bl-2xl" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-[#e040a0] rounded-br-2xl" />

            {/* Scanning Laser Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[#e040a0] rounded-full shadow-[0_0_12px_rgba(224,64,160,0.8)] animate-[scan_2.5s_ease-in-out_infinite]" />

            {/* Center dot */}
            <div className="w-2.5 h-2.5 bg-[#e040a0] rounded-full animate-pulse" />
          </div>

          {/* Floating Pill Overlay */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#ffffff]/80 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center gap-2 shadow-sm border border-[#ffffff]/50">
            <span className="material-symbols-outlined text-sm text-[#0096cc]">
              document_scanner
            </span>
            <span className="text-xs font-bold text-[#2e1a28]">
              {isAnalyzing ? analysisStatus : 'Auto-detecting label...'}
            </span>
          </div>

          {/* Loading Indicator */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-[#fef7ff]/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 z-20">
              <span className="material-symbols-outlined text-4xl text-[#e040a0] animate-spin mb-2">
                autorenew
              </span>
              <p className="text-sm font-bold text-[#2e1a28]">{analysisStatus}</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="flex-1 flex flex-col items-center justify-center gap-1.5 bg-[#e040a0] hover:bg-[#a02070] text-white py-3.5 px-4 rounded-2xl shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer font-bold text-sm"
        >
          <span
            className="material-symbols-outlined text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            add_photo_alternate
          </span>
          <span>Upload Image</span>
        </button>

        <button
          onClick={() => triggerSampleScan('Daily Collagen & Zinc')}
          disabled={isAnalyzing}
          className="flex-1 flex flex-col items-center justify-center gap-1.5 bg-[#eedcff] hover:bg-[#c8a8e8] text-[#2e2040] py-3.5 px-4 rounded-2xl shadow-sm border border-[#dcc8e0]/50 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer font-bold text-sm"
        >
          <span className="material-symbols-outlined text-2xl">barcode_scanner</span>
          <span>Scan Barcode</span>
        </button>
      </div>

      {/* Quick Test Samples Bar */}
      <div className="p-3 bg-[#f8eef8] rounded-xl border border-[#dcc8e0]/30">
        <p className="text-xs font-bold text-[#604868] mb-2">
          Or try instant Gemini label parsing on sample products:
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => triggerSampleScan('Prenatal DHA & Iron Complex')}
            className="text-xs bg-[#ffffff] hover:bg-[#ffd6ee] text-[#2e1a28] px-3 py-1 rounded-full font-bold border border-[#dcc8e0] transition-colors cursor-pointer"
          >
            + Prenatal DHA & Iron
          </button>
          <button
            onClick={() => triggerSampleScan('Magnesium Glycinate 400mg')}
            className="text-xs bg-[#ffffff] hover:bg-[#eedcff] text-[#2e1a28] px-3 py-1 rounded-full font-bold border border-[#dcc8e0] transition-colors cursor-pointer"
          >
            + Magnesium Glycinate
          </button>
        </div>
      </div>

      {/* Recent Scans */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#2e1a28]">Recent Scans</h2>
          <span className="text-xs font-bold text-[#0096cc]">View All</span>
        </div>

        <div className="flex flex-col gap-3">
          {recentScans.map((scan) => {
            const hasFlag = scan.status === 'review' || scan.status === 'warning';

            return (
              <div
                key={scan.id}
                onClick={() => onOpenSupplementDetail(scan)}
                className="bg-[#ffffff] rounded-2xl p-3 flex items-center gap-3.5 shadow-sm border border-[#dcc8e0]/30 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="w-13 h-13 rounded-xl bg-[#ece2ec] overflow-hidden shrink-0 flex items-center justify-center text-[#7c52aa]">
                  {scan.imageUrl ? (
                    <img
                      src={scan.imageUrl}
                      alt={scan.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-2xl">pill</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-[#2e1a28] truncate">
                    {scan.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#ffd6ee] text-[#3d0028] text-[10px] font-bold uppercase tracking-wider">
                      {scan.category || 'Supplement'}
                    </span>
                    <span className="text-xs text-[#604868] flex items-center gap-1 font-medium">
                      {hasFlag ? (
                        <>
                          <span className="material-symbols-outlined text-xs text-[#f59e0b]">
                            warning
                          </span>
                          1 Flag
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-xs text-[#10b981]">
                            check_circle
                          </span>
                          Safe
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <button className="w-8 h-8 rounded-full bg-[#fef7ff] flex items-center justify-center text-[#604868] hover:bg-[#e040a0] hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward_ios
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
