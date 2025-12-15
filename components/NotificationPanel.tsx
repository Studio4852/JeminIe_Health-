import React from 'react';
import { Bell, Pill, AlertTriangle, Activity, Info, Check, Play, MessageSquare } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationPanelProps {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onAction: (notification: AppNotification) => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ 
  notifications, 
  onClose, 
  onMarkAllRead,
  onAction 
}) => {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'MEDICATION': return <Pill size={16} className="text-violet-600" />;
      case 'REFILL': return <AlertTriangle size={16} className="text-amber-600" />;
      case 'HEALTH': return <Activity size={16} className="text-indigo-600" />;
      case 'VOICE': return <Play size={16} className="text-fuchsia-600 ml-0.5" />;
      default: return <Info size={16} className="text-slate-600" />;
    }
  };

  const getBgColor = (type: AppNotification['type']) => {
    switch (type) {
      case 'MEDICATION': return 'bg-violet-50';
      case 'REFILL': return 'bg-amber-50';
      case 'HEALTH': return 'bg-indigo-50';
      case 'VOICE': return 'bg-fuchsia-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className="absolute top-full right-0 mt-3 w-80 md:w-96 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
      <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-slate-700" />
          <h3 className="font-bold text-slate-800 text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <button 
          onClick={onMarkAllRead}
          className="text-xs text-violet-600 font-semibold hover:text-violet-700 hover:underline"
        >
          Mark all read
        </button>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-20" />
            <p className="text-xs">No notifications yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map(notification => (
              <div 
                key={notification.id} 
                onClick={() => onAction(notification)}
                className={`p-4 transition hover:bg-slate-50 cursor-pointer relative ${notification.isRead ? 'opacity-70' : 'bg-white'}`}
              >
                {!notification.isRead && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-violet-500"></div>
                )}
                
                <div className="flex gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${getBgColor(notification.type)}`}>
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className={`text-sm font-semibold ${notification.isRead ? 'text-slate-600' : 'text-slate-800'}`}>
                        {notification.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                        {notification.timestamp}
                      </span>
                    </div>
                    
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-2">
                      {notification.message}
                    </p>

                    {notification.type === 'VOICE' && (
                      <div className="inline-flex items-center gap-2 px-2 py-1 bg-violet-100 rounded-md text-violet-700 text-xs font-bold">
                        <Play size={10} fill="currentColor" /> Play Voice Message (0:24)
                      </div>
                    )}
                    
                    {notification.actionId && notification.type !== 'VOICE' && (
                      <span className="text-xs font-semibold text-violet-600 hover:underline">
                        View Details →
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
        <button onClick={onClose} className="text-xs text-slate-500 font-medium hover:text-slate-800">
          Close Panel
        </button>
      </div>
    </div>
  );
};

export default NotificationPanel;