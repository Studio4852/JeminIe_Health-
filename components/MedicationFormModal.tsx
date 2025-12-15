import React, { useState } from 'react';
import { X, Pill, Clock, Calendar } from 'lucide-react';

interface MedicationFormModalProps {
  onClose: () => void;
  onSave: (med: any) => void;
}

const MedicationFormModal: React.FC<MedicationFormModalProps> = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('Once Daily');
  const [time, setTime] = useState('08:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: `m-${Date.now()}`,
      name,
      dosage,
      frequency,
      remainingSupply: 30, // Default start
      totalSupply: 30,
      nextDose: formatTime(time),
      image: 'https://picsum.photos/100/100'
    });
  };

  const formatTime = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${minutes} ${ampm}`;
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 scale-100 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Pill className="text-violet-600" size={24} />
            Add Medication
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Drug Name</label>
            <input 
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Metformin"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Dosage</label>
                <input 
                  required
                  value={dosage}
                  onChange={e => setDosage(e.target.value)}
                  placeholder="500mg"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Time</label>
                <input 
                  type="time"
                  required
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
             </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Frequency</label>
            <select
              value={frequency}
              onChange={e => setFrequency(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option>Once Daily</option>
              <option>Twice Daily</option>
              <option>Three Times Daily</option>
              <option>As Needed</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl shadow-lg shadow-violet-500/30 transition mt-4"
          >
            Save Prescription
          </button>
        </form>
      </div>
    </div>
  );
};

export default MedicationFormModal;