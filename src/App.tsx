import React, { useState, useMemo } from 'react';
import {
  INITIAL_USER,
  INITIAL_SUPPLEMENTS,
  INITIAL_DAILY_LOG,
  INITIAL_ACCESS_LOGS,
} from './data/initialData';
import { UserProfile, Supplement, DailyLog, AccessLog, PeriodRecord, FlowLevel, MoodType } from './types';
import {
  loadSavedPeriods,
  savePeriodsToStorage,
  computeCycleInfo,
  formatDateISO,
} from './utils/cycleUtils';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthScreen } from './components/AuthScreen';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeView } from './components/HomeView';
import { SuppsView } from './components/SuppsView';
import { CycleView } from './components/CycleView';
import { GuardianView } from './components/GuardianView';
import { InsightsView } from './components/InsightsView';
import { SupplementDetailModal } from './components/SupplementDetailModal';

export default function App() {
  const [screenState, setScreenState] = useState<
    'splash' | 'onboarding' | 'auth' | 'app'
  >('splash');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [supplements, setSupplements] = useState<Supplement[]>(INITIAL_SUPPLEMENTS);
  
  // Persistent Period Records & Computed Cycle Info
  const [periodRecords, setPeriodRecords] = useState<PeriodRecord[]>(() => loadSavedPeriods());
  const cycleInfo = useMemo(() => computeCycleInfo(periodRecords), [periodRecords]);

  const [dailyLog, setDailyLog] = useState<DailyLog>(INITIAL_DAILY_LOG);
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>(INITIAL_ACCESS_LOGS);
  const [selectedSupplement, setSelectedSupplement] = useState<Supplement | null>(
    null
  );
  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  // Period Record State Handlers
  const handleSavePeriodRecord = (record: PeriodRecord) => {
    setPeriodRecords((prev) => {
      const exists = prev.some((p) => p.id === record.id);
      let updated: PeriodRecord[];
      if (exists) {
        updated = prev.map((p) => (p.id === record.id ? record : p));
      } else {
        updated = [record, ...prev];
      }
      updated.sort((a, b) => b.startDate.localeCompare(a.startDate));
      savePeriodsToStorage(updated);
      return updated;
    });
  };

  const handleDeletePeriodRecord = (recordId: string) => {
    setPeriodRecords((prev) => {
      const updated = prev.filter((p) => p.id !== recordId);
      savePeriodsToStorage(updated);
      return updated;
    });
  };

  const handleSaveDailySymptomLog = (flow: FlowLevel, cramps: number, fatigue: number, mood: MoodType) => {
    setDailyLog((prev) => ({
      ...prev,
      date: formatDateISO(new Date()),
      flow,
      cramps,
      fatigue,
      mood,
    }));
  };

  // Handlers
  const handleRoleToggle = () => {
    setUser((prev) => ({
      ...prev,
      role: prev.role === 'individual' ? 'guardian' : 'individual',
    }));
  };

  const handleToggleTaken = (suppId: string) => {
    setSupplements((prev) =>
      prev.map((s) =>
        s.id === suppId ? { ...s, takenToday: !s.takenToday } : s
      )
    );
  };

  const handleAddNewSupplement = (newSupp: Supplement) => {
    setSupplements((prev) => [newSupp, ...prev]);
  };

  const handleUpdateSupplement = (updated: Supplement) => {
    setSupplements((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s))
    );
    setSelectedSupplement(updated);
  };

  const handleApproveGuardianRequest = (reqId: string) => {
    setUser((prev) => ({
      ...prev,
      pendingRequests: prev.pendingRequests.filter((r) => r.id !== reqId),
      connectedGuardians: [
        ...prev.connectedGuardians,
        {
          id: reqId,
          guardianName: 'Sarah',
          guardianEmail: 'sarah.guardian@example.com',
          guardianCode: prev.guardianCode,
          connectedAt: new Date().toISOString().split('T')[0],
          status: 'approved',
        },
      ],
    }));

    setAccessLogs((prev) => [
      {
        id: 'log_' + Date.now(),
        title: 'Guardian Approved',
        description: 'You approved Sarah as a Guardian.',
        timestamp: 'Just now',
        type: 'access',
        severity: 'normal',
      },
      ...prev,
    ]);

    triggerToast('Guardian access request approved!');
  };

  const handleDeclineGuardianRequest = (reqId: string) => {
    setUser((prev) => ({
      ...prev,
      pendingRequests: prev.pendingRequests.filter((r) => r.id !== reqId),
    }));
    triggerToast('Guardian access request declined.');
  };

  const handleConnectCodeSubmit = (code: string) => {
    triggerToast(`Connection code ${code} submitted.`);
  };

  const triggerToast = (msg: string) => {
    setNotificationToast(msg);
    setTimeout(() => setNotificationToast(null), 3000);
  };

  // Screen Routing
  if (screenState === 'splash') {
    return <SplashScreen onComplete={() => setScreenState('onboarding')} />;
  }

  if (screenState === 'onboarding') {
    return (
      <OnboardingScreen
        onGetStarted={() => setScreenState('auth')}
        onAlreadyHaveAccount={() => setScreenState('auth')}
      />
    );
  }

  if (screenState === 'auth') {
    return (
      <AuthScreen
        onSuccess={(loggedUser) => {
          setUser(loggedUser);
          setScreenState('app');
        }}
        onBack={() => setScreenState('onboarding')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fef7ff] text-[#2e1a28] font-['DM_Sans',sans-serif] selection:bg-[#ffd6ee] selection:text-[#3d0028] relative">
      {/* Top Header Bar */}
      <TopAppBar
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onRoleToggle={handleRoleToggle}
        unreadAlertsCount={1}
        onNotificationClick={() =>
          triggerToast('Safety System: 1 interaction alert detected for St. John\'s Wort.')
        }
      />

      {/* Global Toast Banner */}
      {notificationToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#2e1a28] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-[#e040a0] text-sm">info</span>
          {notificationToast}
        </div>
      )}

      {/* Main View Container */}
      <main className="w-full">
        {activeTab === 'home' && (
          <HomeView
            user={user}
            supplements={supplements}
            cycleInfo={cycleInfo}
            onNavigateTab={setActiveTab}
            onOpenSupplementDetail={(supp) => setSelectedSupplement(supp)}
            onToggleTaken={handleToggleTaken}
          />
        )}

        {activeTab === 'supps' && (
          <SuppsView
            recentScans={supplements}
            onOpenSupplementDetail={(supp) => setSelectedSupplement(supp)}
            onAddNewSupplement={handleAddNewSupplement}
          />
        )}

        {activeTab === 'cycle' && (
          <CycleView
            cycleInfo={cycleInfo}
            periodRecords={periodRecords}
            onSavePeriodRecord={handleSavePeriodRecord}
            onDeletePeriodRecord={handleDeletePeriodRecord}
            onSaveDailySymptomLog={handleSaveDailySymptomLog}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsView supplements={supplements} cycleInfo={cycleInfo} />
        )}

        {activeTab === 'profile' && (
          <GuardianView
            user={user}
            supplements={supplements}
            cycleInfo={cycleInfo}
            accessLogs={accessLogs}
            onApproveRequest={handleApproveGuardianRequest}
            onDeclineRequest={handleDeclineGuardianRequest}
            onConnectCodeSubmit={handleConnectCodeSubmit}
            onRoleToggle={handleRoleToggle}
          />
        )}
      </main>

      {/* Supplement Analysis Detail Modal */}
      <SupplementDetailModal
        supplement={selectedSupplement}
        onClose={() => setSelectedSupplement(null)}
        onUpdateSupplement={handleUpdateSupplement}
      />

      {/* Bottom Navigation */}
      <BottomNavBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isGuardianMode={user.role === 'guardian'}
      />
    </div>
  );
}

