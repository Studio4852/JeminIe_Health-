import React from 'react';
import { Phone, Mail, Clock, MapPin, Newspaper } from 'lucide-react';

const BROADCAST_MESSAGES = [
  { id: 1, title: 'Holiday Hours', date: 'Dec 20', content: 'We will be closed on Dec 25th. Please request refills by Dec 23rd.' },
  { id: 2, title: 'Flu Shots Available', date: 'Nov 10', content: 'Walk-in flu shots are now available every Tuesday and Thursday.' },
  { id: 3, title: 'Health Tip: Hydration', date: 'Oct 05', content: 'Remember to drink at least 8 glasses of water daily while on Metformin.' },
];

const SupportHub: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800">Support & Updates</h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Phone className="text-violet-600" size={20} />
          Contact Pharmacy
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-800">Direct Line</p>
              <p className="text-sm text-slate-500 mb-2">Speak with Pharmacist Ade</p>
              <button className="bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-green-700 transition">
                Call Now
              </button>
            </div>
          </div>

          <div className="border-t border-slate-100 my-4"></div>

          <div className="grid grid-cols-2 gap-4 text-sm">
             <div>
               <div className="flex items-center gap-2 text-slate-500 mb-1">
                 <Clock size={14} /> Hours
               </div>
               <p className="font-medium text-slate-800">Mon-Fri: 8am - 8pm</p>
               <p className="font-medium text-slate-800">Sat: 9am - 5pm</p>
             </div>
             <div>
               <div className="flex items-center gap-2 text-slate-500 mb-1">
                 <MapPin size={14} /> Location
               </div>
               <p className="font-medium text-slate-800">123 Health Ave</p>
               <p className="font-medium text-slate-800">Lagos, NG</p>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <Newspaper className="text-violet-600" size={20} />
          <h3 className="font-bold text-slate-800">Pharmacy News</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {BROADCAST_MESSAGES.map(msg => (
            <div key={msg.id} className="p-4 hover:bg-slate-50 transition">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-800 text-sm">{msg.title}</h4>
                <span className="text-xs text-slate-400">{msg.date}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{msg.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupportHub;