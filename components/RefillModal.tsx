import React, { useState } from 'react';
import { Truck, Store, X, CheckCircle } from 'lucide-react';
import { Medication } from '../types';

interface RefillModalProps {
  medication: Medication | null;
  onClose: () => void;
  onConfirm: (method: 'DELIVERY' | 'PICKUP') => void;
}

const RefillModal: React.FC<RefillModalProps> = ({ medication, onClose, onConfirm }) => {
  const [method, setMethod] = useState<'DELIVERY' | 'PICKUP' | null>(null);

  if (!medication) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Refill Request</h3>
            <p className="text-sm text-slate-500">{medication.name} {medication.dosage}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-slate-600 mb-6">
          How would you like to receive your refill?
        </p>

        <div className="space-y-3 mb-8">
          <div 
            onClick={() => setMethod('DELIVERY')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center gap-4 ${method === 'DELIVERY' ? 'border-violet-500 bg-violet-50' : 'border-slate-100 hover:border-violet-200'}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${method === 'DELIVERY' ? 'bg-violet-100 text-violet-600' : 'bg-slate-100 text-slate-400'}`}>
              <Truck size={20} />
            </div>
            <div className="flex-1">
              <p className={`font-bold text-sm ${method === 'DELIVERY' ? 'text-violet-900' : 'text-slate-700'}`}>Home Delivery</p>
              <p className="text-xs text-slate-500">Standard fee: ₦200</p>
            </div>
            {method === 'DELIVERY' && <CheckCircle size={20} className="text-violet-600" />}
          </div>

          <div 
            onClick={() => setMethod('PICKUP')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center gap-4 ${method === 'PICKUP' ? 'border-violet-500 bg-violet-50' : 'border-slate-100 hover:border-violet-200'}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${method === 'PICKUP' ? 'bg-violet-100 text-violet-600' : 'bg-slate-100 text-slate-400'}`}>
              <Store size={20} />
            </div>
            <div className="flex-1">
              <p className={`font-bold text-sm ${method === 'PICKUP' ? 'text-violet-900' : 'text-slate-700'}`}>In-Store Pickup</p>
              <p className="text-xs text-slate-500">Free of charge</p>
            </div>
            {method === 'PICKUP' && <CheckCircle size={20} className="text-violet-600" />}
          </div>
        </div>

        <button 
          onClick={() => method && onConfirm(method)} 
          disabled={!method}
          className="w-full py-3.5 rounded-xl bg-violet-600 disabled:bg-slate-200 disabled:text-slate-400 font-bold text-white hover:bg-violet-700 transition shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2"
        >
          Confirm Request
        </button>
      </div>
    </div>
  );
};

export default RefillModal;