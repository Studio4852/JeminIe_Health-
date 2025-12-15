import React, { useState, useEffect, useCallback } from 'react';
import { LayoutGrid, Pill, Activity, MessageSquare, User as UserIcon, Bell, LogOut, Gift, Settings, Plus, HelpCircle } from 'lucide-react';
import { Medication, BPReading, GlucoseReading, UserProfile, AppView, RewardItem, CommunicationPreferences, AppNotification } from './types';
import LoyaltyCard from './components/LoyaltyCard';
import MedicationCard from './components/MedicationCard';
import HealthMonitor from './components/HealthMonitor';
import JemineAssistant from './components/JemineAssistant';
import LoginScreen from './components/LoginScreen';
import RewardsHub from './components/RewardsHub';
import ProfileSettings from './components/ProfileSettings';
import NotificationPanel from './components/NotificationPanel';
import RefillModal from './components/RefillModal';
import NotificationDetailModal from './components/NotificationDetailModal';
import MedicationFormModal from './components/MedicationFormModal';
import SurveyModal from './components/SurveyModal';
import SupportHub from './components/SupportHub';
import { WelcomeHeader, StatsOverview, NextDoseCard, NotificationHistory } from './components/DashboardWidgets';

// Mock Data
const INITIAL_MEDS: Medication[] = [
  {
    id: 'm1',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once Daily',
    remainingSupply: 4,
    totalSupply: 30,
    nextDose: '08:00 AM',
    image: 'https://picsum.photos/100/100'
  },
  {
    id: 'm2',
    name: 'Atorvastatin',
    dosage: '20mg',
    frequency: 'Before Bed',
    remainingSupply: 25,
    totalSupply: 30,
    nextDose: '09:00 PM',
    image: 'https://picsum.photos/100/100'
  }
];

const INITIAL_BP: BPReading[] = [
  { id: '1', date: 'Mon', systolic: 125, diastolic: 82, pulse: 72 },
  { id: '2', date: 'Tue', systolic: 122, diastolic: 79, pulse: 70 },
  { id: '3', date: 'Wed', systolic: 118, diastolic: 78, pulse: 71 },
  { id: '4', date: 'Thu', systolic: 124, diastolic: 80, pulse: 74 },
  { id: '5', date: 'Fri', systolic: 130, diastolic: 85, pulse: 75 },
];

const INITIAL_GLUCOSE: GlucoseReading[] = [
  { id: '1', date: 'Mon', value: 95, context: 'Fasting' },
  { id: '2', date: 'Tue', value: 102, context: 'Fasting' },
  { id: '3', date: 'Wed', value: 145, context: 'Post-Meal' },
  { id: '4', date: 'Thu', value: 98, context: 'Fasting' },
  { id: '5', date: 'Fri', value: 110, context: 'Random' },
];

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n0',
    type: 'SURVEY',
    title: 'Monthly Check-in',
    message: 'How is your experience with Jemine? Earn 50 points for feedback.',
    timestamp: 'Just now',
    isRead: false,
    actionId: 'survey-1'
  },
  {
    id: 'n1',
    type: 'VOICE',
    title: 'New Voice Note',
    message: 'Message from Pharmacist Ade regarding your new Lisinopril prescription.',
    timestamp: '2 hours ago',
    isRead: false,
  },
  {
    id: 'n2',
    type: 'SYSTEM',
    title: 'Welcome to Jemine',
    message: 'Your medication schedule is set. We will remind you at 08:00 AM and 09:00 PM daily. Contact support if you need help.',
    timestamp: 'Yesterday',
    isRead: true,
  },
  {
    id: 'n3',
    type: 'REFILL',
    title: 'Low Supply Alert',
    message: 'Your Lisinopril is running low (4 days left). Tap to order a refill.',
    timestamp: 'Yesterday',
    isRead: false,
    actionId: 'm1'
  }
];

// Auto-logout timeout in milliseconds (e.g., 2 minutes for demo, real world 15 mins)
const INACTIVITY_TIMEOUT = 2 * 60 * 1000;

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [medications, setMedications] = useState<Medication[]>(INITIAL_MEDS);
  const [bpReadings, setBpReadings] = useState<BPReading[]>(INITIAL_BP);
  const [glucoseReadings, setGlucoseReadings] = useState<GlucoseReading[]>(INITIAL_GLUCOSE);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  
  const [showNotificationToast, setShowNotificationToast] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<AppNotification | null>(null);
  const [rewardsTab, setRewardsTab] = useState<'catalog' | 'history'>('catalog');
  
  // Modals State
  const [refillMedication, setRefillMedication] = useState<Medication | null>(null);
  const [showAddMedModal, setShowAddMedModal] = useState(false);
  const [showSurveyModal, setShowSurveyModal] = useState(false);

  // Auto-Logout Logic
  const handleLogout = useCallback(() => {
    setUser(null);
    setCurrentView(AppView.DASHBOARD);
    setShowNotificationToast(false);
    setShowProfileMenu(false);
    setShowNotificationPanel(false);
    setRefillMedication(null);
    setSelectedNotification(null);
    setShowAddMedModal(false);
    setShowSurveyModal(false);
  }, []);

  useEffect(() => {
    if (!user) return;

    let inactivityTimer: ReturnType<typeof setTimeout>;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        handleLogout();
        alert("Session timed out due to inactivity.");
      }, INACTIVITY_TIMEOUT);
    };

    // Initial start
    resetTimer();

    // Listeners for activity
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keypress', resetTimer);
    window.addEventListener('click', resetTimer);
    window.addEventListener('scroll', resetTimer);

    return () => {
      clearTimeout(inactivityTimer);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keypress', resetTimer);
      window.removeEventListener('click', resetTimer);
      window.removeEventListener('scroll', resetTimer);
    };
  }, [user, handleLogout]);

  // Simulate Live Events
  useEffect(() => {
    if (user) {
      // Login toast
      const timer = setTimeout(() => {
        setShowNotificationToast(true);
      }, 1500);

      // Simulate a live reminder coming in
      const reminderTimer = setTimeout(() => {
        const newNotification: AppNotification = {
          id: `n-${Date.now()}`,
          type: 'HEALTH',
          title: 'BP Check Required',
          message: 'It has been 3 days since your last check. Please log your blood pressure reading.',
          timestamp: 'Just now',
          isRead: false,
          actionId: 'health'
        };
        setNotifications(prev => [newNotification, ...prev]);
        // Also show toast
        alert("🔔 Reminder: Please check your Blood Pressure"); 
      }, 12000);

      return () => {
        clearTimeout(timer);
        clearTimeout(reminderTimer);
      };
    }
  }, [user]);

  const handleLogin = (usernameInput: string) => {
    const displayName = usernameInput.toLowerCase().includes('faduka') ? 'Fadeke' : usernameInput;

    setUser({
      name: displayName,
      loyaltyPoints: 1250,
      tier: 'Bronze',
      hasConsented: true,
      preferences: {
        language: 'English',
        channels: {
          whatsapp: true,
          sms: false,
          voice: true,
          email: true
        }
      },
      rewardHistory: [
        { id: 'h1', date: '2 days ago', description: 'Weekly Adherence Bonus', points: 50, type: 'EARNED' },
        { id: 'h2', date: '5 days ago', description: 'Blood Pressure Log', points: 20, type: 'EARNED' },
        { id: 'h3', date: '1 week ago', description: 'Prescription Refill', points: 100, type: 'EARNED' },
        { id: 'h4', date: '2 weeks ago', description: 'Redeemed: ₦2,500 Voucher', points: 500, type: 'REDEEMED' }
      ]
    });
  };

  const handleTakeMedication = (id: string) => {
    setMedications(prev => prev.map(med => {
      if (med.id === id) {
        return { ...med, remainingSupply: Math.max(0, med.remainingSupply - 1) };
      }
      return med;
    }));
    
    if (user) {
      const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: 'Medication Taken On Time',
        points: 10,
        type: 'EARNED' as const
      };
      
      setUser(prev => prev ? ({ 
        ...prev, 
        loyaltyPoints: prev.loyaltyPoints + 10,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);
      
      alert("Dose logged! +10 Loyalty Points awarded.");
    }
  };

  const handleRedeem = (reward: RewardItem) => {
    if (user && user.loyaltyPoints >= reward.cost) {
      const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: `Redeemed: ${reward.title}`,
        points: reward.cost,
        type: 'REDEEMED' as const
      };

      setUser(prev => prev ? ({
        ...prev,
        loyaltyPoints: prev.loyaltyPoints - reward.cost,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);
    }
  };

  const handleUpdatePreferences = (prefs: CommunicationPreferences) => {
    if (user) {
      setUser(prev => prev ? ({ ...prev, preferences: prefs }) : null);
    }
  };

  // Refill Handling
  const handleInitiateRefill = (id: string) => {
    const med = medications.find(m => m.id === id);
    if (med) {
      setRefillMedication(med);
    }
  };

  const handleConfirmRefill = (method: 'DELIVERY' | 'PICKUP') => {
    if (refillMedication && user) {
      const isDelivery = method === 'DELIVERY';
      const pointsAwarded = 50;

      // Update history
      const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: `Refill Request (${isDelivery ? 'Delivery' : 'Pickup'})`,
        points: pointsAwarded,
        type: 'EARNED' as const
      };

      setUser(prev => prev ? ({
        ...prev,
        loyaltyPoints: prev.loyaltyPoints + pointsAwarded,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);

      alert(`Success! Refill request sent for ${refillMedication.name}.\nMethod: ${isDelivery ? 'Home Delivery' : 'In-Store Pickup'}\n+${pointsAwarded} Loyalty Points earned!`);
      setRefillMedication(null);
    }
  };

  const handleAddBP = (systolic: number, diastolic: number) => {
    const newReading: BPReading = {
      id: Date.now().toString(),
      date: 'Today',
      systolic,
      diastolic,
      pulse: 72 // Mock pulse
    };
    setBpReadings(prev => [...prev, newReading]);
    
    if (user) {
      const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: 'Health Metric Logged',
        points: 20,
        type: 'EARNED' as const
      };
      setUser(prev => prev ? ({ 
        ...prev, 
        loyaltyPoints: prev.loyaltyPoints + 20,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);
    }
  };

  const handleAddGlucose = (value: number, context: GlucoseReading['context']) => {
    const newReading: GlucoseReading = {
      id: Date.now().toString(),
      date: 'Today',
      value,
      context
    };
    setGlucoseReadings(prev => [...prev, newReading]);

    if (user) {
      const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: 'Glucose Logged',
        points: 20,
        type: 'EARNED' as const
      };
      setUser(prev => prev ? ({ 
        ...prev, 
        loyaltyPoints: prev.loyaltyPoints + 20,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);
    }
  };

  const handleSaveNewMed = (newMed: Medication) => {
    setMedications(prev => [...prev, newMed]);
    setShowAddMedModal(false);
    alert(`${newMed.name} added to your profile.`);
  };

  const handleSurveyComplete = (points: number) => {
    setShowSurveyModal(false);
    if (user) {
       const newHistoryItem = {
        id: Date.now().toString(),
        date: 'Just now',
        description: 'Completed Health Survey',
        points: points,
        type: 'EARNED' as const
      };
      setUser(prev => prev ? ({ 
        ...prev, 
        loyaltyPoints: prev.loyaltyPoints + points,
        rewardHistory: [...prev.rewardHistory, newHistoryItem]
      }) : null);
      alert(`Thank you for your feedback! You earned ${points} points.`);
    }
  };

  // Notification Handlers
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notification: AppNotification) => {
    // Mark as read immediately when clicked in panel
    setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, isRead: true } : n));
    setSelectedNotification(notification);
    setShowNotificationPanel(false);
  };

  const handleModalAction = () => {
    if (!selectedNotification) return;
    const notification = selectedNotification;
    
    // Close modal
    setSelectedNotification(null);
    
    // Perform navigation based on type
    if (notification.type === 'MEDICATION' || notification.type === 'REFILL') {
      setCurrentView(AppView.MEDICATIONS);
      if (notification.actionId) {
        handleInitiateRefill(notification.actionId);
      }
    } else if (notification.type === 'HEALTH') {
      setCurrentView(AppView.HEALTH);
    } else if (notification.type === 'SURVEY') {
      setShowSurveyModal(true);
    }
  };

  const renderContent = () => {
    if (!user) return null;

    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <div className="space-y-6">
            <WelcomeHeader user={user} />
            
            <StatsOverview 
              user={user} 
              bpReadings={bpReadings} 
              onNavigate={setCurrentView} 
            />
            
            <NextDoseCard 
              medication={medications.find(m => m.remainingSupply > 0)} 
              onTake={handleTakeMedication} 
            />

            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center justify-between">
                Your Daily Plan
                <button 
                  onClick={() => setCurrentView(AppView.MEDICATIONS)}
                  className="text-violet-600 text-sm font-medium hover:underline"
                >
                  View All
                </button>
              </h2>
              <div className="space-y-3">
                {medications.map(med => (
                  <MedicationCard 
                    key={med.id} 
                    medication={med} 
                    onTake={handleTakeMedication}
                    onRefill={handleInitiateRefill}
                  />
                ))}
              </div>
            </div>

            <NotificationHistory history={notifications.filter(n => n.isRead)} />

            <div 
              className="bg-violet-50 border border-violet-100 rounded-xl p-5 cursor-pointer hover:bg-violet-100 transition mt-6"
              onClick={() => setCurrentView(AppView.AI_ASSISTANT)}
            >
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-violet-600">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-violet-900">Have questions?</h3>
                  <p className="text-sm text-violet-700">Chat with Jemine about your health or medications.</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case AppView.MEDICATIONS:
        return (
          <div className="space-y-4 animate-in slide-in-from-right-4 duration-500">
             <div className="flex justify-between items-center mb-2">
               <h2 className="text-xl font-bold text-slate-800">My Medications</h2>
               <button 
                onClick={() => setShowAddMedModal(true)}
                className="bg-violet-600 text-white p-2 rounded-full hover:bg-violet-700 transition shadow-md"
               >
                 <Plus size={20} />
               </button>
             </div>
             {medications.map(med => (
               <MedicationCard 
                 key={med.id} 
                 medication={med} 
                 onTake={handleTakeMedication}
                 onRefill={handleInitiateRefill}
               />
             ))}
          </div>
        );

      case AppView.HEALTH:
        return (
          <HealthMonitor 
            bpReadings={bpReadings} 
            glucoseReadings={glucoseReadings}
            onAddBP={handleAddBP}
            onAddGlucose={handleAddGlucose}
          />
        );

      case AppView.AI_ASSISTANT:
        return (
          <JemineAssistant 
            medications={medications} 
            bpReadings={bpReadings} 
            glucoseReadings={glucoseReadings}
          />
        );
        
      case AppView.REWARDS:
        return <RewardsHub user={user} onRedeem={handleRedeem} initialTab={rewardsTab} />;

      case AppView.PROFILE:
        return <ProfileSettings user={user} onUpdatePreferences={handleUpdatePreferences} />;
        
      case AppView.SUPPORT:
        return <SupportHub />;

      default:
        return <div className="p-10 text-center text-slate-500">Coming Soon</div>;
    }
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20 md:pb-0 font-sans">
      {/* Top Navigation / Header */}
      <header className="bg-white sticky top-0 z-20 shadow-sm px-4 py-3 flex justify-between items-center md:px-8 md:py-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView(AppView.DASHBOARD)}>
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            J
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">Jemine</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotificationPanel(!showNotificationPanel);
                setShowProfileMenu(false);
              }}
              className={`relative p-2 rounded-full transition ${showNotificationPanel ? 'bg-violet-50 text-violet-600' : 'hover:bg-slate-50 text-slate-600'}`}
            >
              <Bell size={22} />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white animate-pulse"></span>
              )}
            </button>
            {showNotificationPanel && (
              <NotificationPanel 
                notifications={notifications}
                onClose={() => setShowNotificationPanel(false)}
                onMarkAllRead={handleMarkAllRead}
                onAction={handleNotificationClick}
              />
            )}
          </div>
          
          <div className="relative">
            <button 
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotificationPanel(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full hover:bg-slate-200 transition"
            >
              <UserIcon size={16} className="text-slate-500" />
              <span className="text-sm font-medium text-slate-700 hidden md:inline">{user.name}</span>
            </button>
            
            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-50 md:hidden bg-slate-50">
                  <p className="font-bold text-slate-800 text-sm">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.tier} Member</p>
                </div>
                <button 
                  onClick={() => { setCurrentView(AppView.PROFILE); setShowProfileMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition"
                >
                  <Settings size={16} />
                  Settings
                </button>
                <button 
                  onClick={() => { setCurrentView(AppView.SUPPORT); setShowProfileMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition"
                >
                  <HelpCircle size={16} />
                  Support
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition border-t border-slate-50"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      {showNotificationToast && (
        <div className="fixed top-20 right-4 z-50 bg-white border-l-4 border-violet-500 shadow-xl rounded-r-lg p-4 max-w-sm animate-in slide-in-from-right duration-500 flex gap-3">
          <div className="flex-1">
            <h4 className="font-bold text-sm text-slate-800">Welcome back, {user.name}!</h4>
            <p className="text-xs text-slate-500 mt-1">Don't forget to take your Lisinopril today. Jemine is here to help.</p>
          </div>
          <button onClick={() => setShowNotificationToast(false)} className="text-slate-400 hover:text-slate-600">×</button>
        </div>
      )}

      {/* Modals */}
      {refillMedication && (
        <RefillModal 
          medication={refillMedication} 
          onClose={() => setRefillMedication(null)} 
          onConfirm={handleConfirmRefill} 
        />
      )}

      {selectedNotification && (
        <NotificationDetailModal 
          notification={selectedNotification} 
          onClose={() => setSelectedNotification(null)}
          onAction={handleModalAction}
        />
      )}

      {showAddMedModal && (
        <MedicationFormModal 
          onClose={() => setShowAddMedModal(false)}
          onSave={handleSaveNewMed}
        />
      )}

      {showSurveyModal && (
        <SurveyModal 
          onClose={() => setShowSurveyModal(false)}
          onComplete={handleSurveyComplete}
        />
      )}

      {/* Main Content Area */}
      <main className="max-w-3xl mx-auto p-4 md:p-8">
        {renderContent()}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 z-30 md:hidden pb-safe">
        <div className="flex justify-around items-center">
          <button 
            onClick={() => setCurrentView(AppView.DASHBOARD)}
            className={`flex flex-col items-center p-3 w-full transition ${currentView === AppView.DASHBOARD ? 'text-violet-600' : 'text-slate-400'}`}
          >
            <LayoutGrid size={24} strokeWidth={currentView === AppView.DASHBOARD ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">Home</span>
          </button>
          <button 
            onClick={() => setCurrentView(AppView.MEDICATIONS)}
            className={`flex flex-col items-center p-3 w-full transition ${currentView === AppView.MEDICATIONS ? 'text-violet-600' : 'text-slate-400'}`}
          >
            <Pill size={24} strokeWidth={currentView === AppView.MEDICATIONS ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">Meds</span>
          </button>
          <button 
            onClick={() => setCurrentView(AppView.HEALTH)}
            className={`flex flex-col items-center p-3 w-full transition ${currentView === AppView.HEALTH ? 'text-violet-600' : 'text-slate-400'}`}
          >
            <Activity size={24} strokeWidth={currentView === AppView.HEALTH ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">Health</span>
          </button>
          <button 
            onClick={() => setCurrentView(AppView.AI_ASSISTANT)}
            className={`flex flex-col items-center p-3 w-full transition ${currentView === AppView.AI_ASSISTANT ? 'text-violet-600' : 'text-slate-400'}`}
          >
            <MessageSquare size={24} strokeWidth={currentView === AppView.AI_ASSISTANT ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">Jemine</span>
          </button>
          <button 
            onClick={() => setCurrentView(AppView.REWARDS)}
            className={`flex flex-col items-center p-3 w-full transition ${currentView === AppView.REWARDS ? 'text-violet-600' : 'text-slate-400'}`}
          >
            <Gift size={24} strokeWidth={currentView === AppView.REWARDS ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">Rewards</span>
          </button>
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 pt-20 px-4 z-10 flex-col">
        <div className="space-y-2 flex-1">
           <button 
            onClick={() => setCurrentView(AppView.DASHBOARD)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.DASHBOARD ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <LayoutGrid size={20} />
            Dashboard
          </button>
           <button 
            onClick={() => setCurrentView(AppView.MEDICATIONS)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.MEDICATIONS ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Pill size={20} />
            Medications
          </button>
           <button 
            onClick={() => setCurrentView(AppView.HEALTH)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.HEALTH ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Activity size={20} />
            Health Monitor
          </button>
          <button 
            onClick={() => setCurrentView(AppView.REWARDS)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.REWARDS ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Gift size={20} />
            Rewards
          </button>
           <button 
            onClick={() => setCurrentView(AppView.AI_ASSISTANT)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.AI_ASSISTANT ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <MessageSquare size={20} />
            AI Assistant
          </button>
          <button 
            onClick={() => setCurrentView(AppView.SUPPORT)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.SUPPORT ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <HelpCircle size={20} />
            Support
          </button>
        </div>

        <div className="pb-8 space-y-4">
             <button 
                onClick={() => setCurrentView(AppView.PROFILE)}
                className={`flex items-center gap-3 w-full p-3 rounded-xl transition font-medium ${currentView === AppView.PROFILE ? 'bg-slate-100 text-slate-800' : 'text-slate-500 hover:bg-slate-50'}`}
            >
                <Settings size={20} />
                Settings
            </button>
            <button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full p-3 rounded-xl transition font-medium text-slate-500 hover:text-red-600 hover:bg-red-50"
            >
                <LogOut size={20} />
                Sign Out
            </button>
            <div className="bg-slate-900 text-white p-4 rounded-xl">
                <p className="text-xs text-slate-400 mb-1">Current Plan</p>
                <p className="font-bold text-sm">Pharmacy Plus +</p>
                <div className="mt-3 w-full bg-slate-700 h-1 rounded-full">
                    <div className="bg-violet-400 h-1 rounded-full w-3/4"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default App;
