import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Clock, ArrowRight, Pill, Activity, AlertTriangle, Info, Mic } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationDetailModalProps {
  notification: AppNotification | null;
  onClose: () => void;
  onAction: () => void;
}

const NotificationDetailModal: React.FC<NotificationDetailModalProps> = ({ notification, onClose, onAction }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Reset state when notification changes
  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [notification]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
      }, 50); // Simulating ~5 seconds duration
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!notification) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'MEDICATION': return <Pill size={32} className="text-violet-600" />;
      case 'REFILL': return <AlertTriangle size={32} className="text-amber-600" />;
      case 'HEALTH': return <Activity size={32} className="text-indigo-600" />;
      case 'VOICE': return <Mic size={32} className="text-fuchsia-600" />;
      default: return <Info size={32} className="text-slate-600" />;
    }
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'MEDICATION': return 'bg-violet-50 text-violet-900';
      case 'REFILL': return 'bg-amber-50 text-amber-900';
      case 'HEALTH': return 'bg-indigo-50 text-indigo-900';
      case 'VOICE': return 'bg-fuchsia-50 text-fuchsia-900';
      default: return 'bg-slate-50 text-slate-900';
    }
  };

  const getActionLabel = () => {
     if (notification.type === 'MEDICATION') return 'View Medications';
     if (notification.type === 'REFILL') return 'Order Refill';
     if (notification.type === 'HEALTH') return 'Log Health Data';
     if (notification.type === 'SURVEY') return 'Take Survey';
     return 'Dismiss';
  };

  const isSurvey = notification.type === 'SURVEY';
  const showAction = notification.type !== 'VOICE' && notification.type !== 'SYSTEM';

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className={`p-6 ${getBgColor()} relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full bg-white/20 hover:bg-white/40 transition"
          >
            <X size={20} />
          </button>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center shadow-sm">
              {getIcon()}
            </div>
            <h3 className="text-xl font-bold">{notification.title}</h3>
            <p className="text-xs opacity-70 font-medium flex items-center gap-1">
              <Clock size={12} /> {notification.timestamp}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-slate-600 leading-relaxed text-sm mb-6 text-center">
            {notification.message}
          </p>

          {/* Voice Player UI */}
          {notification.type === 'VOICE' && (
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <button 
                  onClick={() => {
                    if (progress >= 100) setProgress(0);
                    setIsPlaying(!isPlaying);
                  }}
                  className="w-10 h-10 rounded-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white flex items-center justify-center transition shadow-md flex-shrink-0"
                >
                  {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                </button>
                <div className="flex-1">
                   <p className="text-xs font-bold text-slate-700 mb-1">Voice Message from Pharmacist</p>
                   <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-fuchsia-500 h-full rounded-full transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                      ></div>
                   </div>
                </div>
                <span className="text-xs font-medium text-slate-500 w-8 text-right">
                  0:{Math.floor((progress / 100) * 24).toString().padStart(2, '0')}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 text-center italic">
                Transcription: "Please remember to take your medication with food to avoid stomach upset. Call if you feel dizzy."
              </p>
            </div>
          )}

          <div className="flex gap-3">
             {showAction && (
                <button 
                  onClick={onAction}
                  className={`flex-1 bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-bold text-sm transition shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2`}
                >
                  {getActionLabel()} <ArrowRight size={16} />
                </button>
             )}
             
             {/* Hide dismiss button if it is a survey */}
             {!isSurvey && (
               <button 
                  onClick={onClose}
                  className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${showAction ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-white hover:bg-slate-900 shadow-lg'}`}
               >
                  {showAction ? 'Close' : 'Dismiss'}
               </button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetailModal;