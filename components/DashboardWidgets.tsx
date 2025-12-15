
import React from 'react';
import { Sun, CheckCircle, Activity, Award, ArrowRight, Clock, Pill, AlertTriangle, Play, Info, MessageSquare } from 'lucide-react';
import { Medication, UserProfile, BPReading, AppNotification } from '../types';

export const WelcomeHeader: React.FC<{ user: UserProfile }> = ({ user }) => (
  <div className="mb-6 animate-in slide-in-from-top-4 duration-500">
    <div className="flex justify-between items-end">
      <div>
        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="text-2xl font-bold text-slate-800">
          Good Morning, <span className="text-violet-600">{user.name.split(' ')[0]}</span>
        </h1>
      </div>
      <div className="bg-orange-50 p-2 rounded-full text-orange-500 shadow-sm border border-orange-100">
        <Sun size={24} />
      </div>
    </div>
  </div>
);

export const StatsOverview: React.FC<{ 
  user: UserProfile; 
  bpReadings: BPReading[]; 
  onNavigate: (view: any) => void 
}> = ({ user, bpReadings, onNavigate }) => {
  const lastBP = bpReadings[bpReadings.length - 1];
  
  return (
    <div className="grid grid-cols-3 gap-3 mb-6 animate-in slide-in-from-bottom-2 duration-500 delay-100">
      <div 
        onClick={() => onNavigate('REWARDS')}
        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-violet-200 hover:shadow-md transition group"
      >
        <div className="bg-violet-50 p-2 rounded-full text-violet-600 mb-1 group-hover:scale-110 transition">
          <Award size={18} />
        </div>
        <span className="text-lg font-bold text-slate-800">{user.loyaltyPoints}</span>
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Points</span>
      </div>

      <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-1">
        <div className="bg-emerald-50 p-2 rounded-full text-emerald-600 mb-1">
          <CheckCircle size={18} />
        </div>
        <span className="text-lg font-bold text-slate-800">5 Day</span>
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Streak</span>
      </div>

      <div 
        onClick={() => onNavigate('HEALTH')}
        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-violet-200 hover:shadow-md transition group"
      >
        <div className="bg-pink-50 p-2 rounded-full text-pink-600 mb-1 group-hover:scale-110 transition">
          <Activity size={18} />
        </div>
        <span className="text-sm font-bold text-slate-800 whitespace-nowrap mt-1">
          {lastBP ? `${lastBP.systolic}/${lastBP.diastolic}` : '--/--'}
        </span>
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Last BP</span>
      </div>
    </div>
  );
};

export const NextDoseCard: React.FC<{ 
  medication?: Medication; 
  onTake: (id: string) => void;
}> = ({ medication, onTake }) => {
  if (!medication) {
    return (
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg mb-8 relative overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle size={28} className="text-emerald-100" />
            <h3 className="font-bold text-lg">All Caught Up!</h3>
          </div>
          <p className="text-emerald-50 text-sm opacity-90 leading-relaxed">
            You've taken all your scheduled medications for now. Great job keeping up with your health!
          </p>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-10 transform rotate-12">
           <Award size={120} />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-xl shadow-slate-200 mb-8 relative overflow-hidden group animate-in zoom-in-95 duration-500">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-violet-600 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 group-hover:opacity-30 transition duration-700"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-xs font-medium text-violet-200 mb-3 border border-white/5">
              <Clock size={12} />
              Up Next: {medication.nextDose}
            </span>
            <h3 className="text-xl font-bold tracking-tight">{medication.name}</h3>
            <p className="text-slate-400 text-sm mt-0.5">{medication.dosage} • {medication.frequency}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-lg shadow-violet-900/50 group-hover:scale-110 transition duration-300">
            <Pill size={24} />
          </div>
        </div>

        <button 
          onClick={() => onTake(medication.id)}
          className="w-full bg-white text-slate-900 py-3.5 rounded-xl font-bold text-sm hover:bg-violet-50 transition flex items-center justify-center gap-2 group-hover:translate-y-[-2px] duration-200"
        >
          Mark as Taken <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export const NotificationHistory: React.FC<{ history: AppNotification[] }> = ({ history }) => {
  if (history.length === 0) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'MEDICATION': return <Pill size={14} className="text-violet-600" />;
      case 'REFILL': return <AlertTriangle size={14} className="text-amber-600" />;
      case 'HEALTH': return <Activity size={14} className="text-indigo-600" />;
      case 'VOICE': return <Play size={14} className="text-fuchsia-600 ml-0.5" />;
      case 'SURVEY': return <MessageSquare size={14} className="text-blue-600" />;
      default: return <Info size={14} className="text-slate-600" />;
    }
  };

  return (
    <div className="mt-8 animate-in slide-in-from-bottom-8 duration-700">
      <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
        <Clock size={18} className="text-slate-400" />
        Recent Activity
      </h2>
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-50">
        {history.slice(0, 5).map(item => (
          <div key={item.id} className="p-4 flex gap-3 hover:bg-slate-50 transition">
             <div className="mt-0.5 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 border border-slate-200">
               {getIcon(item.type)}
             </div>
             <div>
               <p className="text-sm font-medium text-slate-700">{item.title}</p>
               <p className="text-xs text-slate-400 mt-0.5">{item.message}</p>
               <p className="text-[10px] text-slate-300 mt-1">{item.timestamp}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
