import React, { useState } from 'react';
import { User, Globe, MessageCircle, Phone, Mail, Bell, Save } from 'lucide-react';
import { UserProfile, CommunicationPreferences } from '../types';

interface ProfileSettingsProps {
  user: UserProfile;
  onUpdatePreferences: (prefs: CommunicationPreferences) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user, onUpdatePreferences }) => {
  const [preferences, setPreferences] = useState<CommunicationPreferences>(user.preferences);
  const [isSaved, setIsSaved] = useState(false);

  const handleToggle = (channel: keyof CommunicationPreferences['channels']) => {
    setPreferences(prev => ({
      ...prev,
      channels: {
        ...prev.channels,
        [channel]: !prev.channels[channel]
      }
    }));
    setIsSaved(false);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPreferences(prev => ({ ...prev, language: e.target.value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    onUpdatePreferences(preferences);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800">Profile & Settings</h2>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {user.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">{user.name}</h3>
          <p className="text-slate-500 text-sm">{user.tier} Member • {user.loyaltyPoints} pts</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <Globe size={18} className="text-violet-600" />
          <h3 className="font-bold text-slate-700">Language Preferences</h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-500 mb-3">Select your preferred language for Jemine (Voice & Chat).</p>
          <select 
            value={preferences.language}
            onChange={handleLanguageChange}
            className="w-full p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:outline-none"
          >
            <option value="English">English</option>
            <option value="Yoruba">Yoruba</option>
            <option value="Hausa">Hausa</option>
            <option value="Igbo">Igbo</option>
            <option value="French">French</option>
            <option value="Spanish">Spanish</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <Bell size={18} className="text-violet-600" />
          <h3 className="font-bold text-slate-700">Communication Channels</h3>
        </div>
        <div className="p-6 space-y-6">
          <p className="text-sm text-slate-500 mb-2">How should we send you medication reminders and refill alerts?</p>
          
          {/* WhatsApp */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">WhatsApp Messages</p>
                <p className="text-xs text-slate-500">Receive secure chat alerts</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={preferences.channels.whatsapp} onChange={() => handleToggle('whatsapp')} className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>

          {/* Voice Call */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Automated Voice Call</p>
                <p className="text-xs text-slate-500">Receive calls in your language</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={preferences.channels.voice} onChange={() => handleToggle('voice')} className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
            </label>
          </div>

          {/* SMS */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">SMS Text Message</p>
                <p className="text-xs text-slate-500">Standard text alerts</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={preferences.channels.sms} onChange={() => handleToggle('sms')} className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
        </div>
      </div>

      <button 
        onClick={handleSave}
        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-md ${
          isSaved ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-violet-600 hover:bg-violet-700 text-white'
        }`}
      >
        {isSaved ? 'Preferences Saved!' : 'Save Changes'}
        {!isSaved && <Save size={20} />}
      </button>
    </div>
  );
};

export default ProfileSettings;