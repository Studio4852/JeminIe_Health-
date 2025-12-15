import React from 'react';
import { Pill, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { Medication } from '../types';

interface MedicationCardProps {
  medication: Medication;
  onTake: (id: string) => void;
  onRefill: (id: string) => void;
}

const MedicationCard: React.FC<MedicationCardProps> = ({ medication, onTake, onRefill }) => {
  const isLowSupply = medication.remainingSupply <= 5;
  const supplyPercent = (medication.remainingSupply / medication.totalSupply) * 100;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center text-violet-600">
            <Pill size={24} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-lg">{medication.name}</h4>
            <p className="text-slate-500 text-sm">{medication.dosage} • {medication.frequency}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-slate-400 uppercase">Next Dose</p>
          <p className="font-medium text-slate-700">{medication.nextDose}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between items-center text-xs mb-1">
          <span className={`${isLowSupply ? 'text-amber-600 font-bold' : 'text-slate-500'}`}>
            {isLowSupply ? 'Low Supply Alert' : 'Supply Remaining'}
          </span>
          <span className="text-slate-700 font-medium">{medication.remainingSupply} / {medication.totalSupply} units</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-2 rounded-full ${isLowSupply ? 'bg-amber-500' : 'bg-violet-500'}`} 
            style={{ width: `${supplyPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button 
          onClick={() => onTake(medication.id)}
          className="flex-1 bg-violet-600 hover:bg-violet-700 text-white py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
        >
          <CheckCircle size={16} />
          Take Dose
        </button>
        {isLowSupply && (
          <button 
            onClick={() => onRefill(medication.id)}
            className="flex-1 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 animate-pulse"
          >
            <AlertTriangle size={16} />
            Refill Now
          </button>
        )}
      </div>
    </div>
  );
};

export default MedicationCard;