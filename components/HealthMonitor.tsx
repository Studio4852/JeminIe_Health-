import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, Plus, BrainCircuit, Droplet, HeartPulse } from 'lucide-react';
import { BPReading, GlucoseReading } from '../types';
import { analyzeHealthTrends } from '../services/geminiService';

interface HealthMonitorProps {
  bpReadings: BPReading[];
  glucoseReadings: GlucoseReading[];
  onAddBP: (systolic: number, diastolic: number) => void;
  onAddGlucose: (value: number, context: GlucoseReading['context']) => void;
}

const HealthMonitor: React.FC<HealthMonitorProps> = ({ bpReadings, glucoseReadings, onAddBP, onAddGlucose }) => {
  const [activeTab, setActiveTab] = useState<'BP' | 'GLUCOSE'>('BP');
  
  // BP Form State
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');

  // Glucose Form State
  const [glucoseValue, setGlucoseValue] = useState('');
  const [glucoseContext, setGlucoseContext] = useState<GlucoseReading['context']>('Fasting');

  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleBPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (systolic && diastolic) {
      onAddBP(Number(systolic), Number(diastolic));
      setSystolic('');
      setDiastolic('');
      setAnalysis(null);
    }
  };

  const handleGlucoseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (glucoseValue) {
      onAddGlucose(Number(glucoseValue), glucoseContext);
      setGlucoseValue('');
      setAnalysis(null);
    }
  };

  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    const data = activeTab === 'BP' ? bpReadings : glucoseReadings;
    const result = await analyzeHealthTrends(data, activeTab);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">Health Monitor</h2>
        <button 
          onClick={handleAnalysis}
          disabled={isAnalyzing || (activeTab === 'BP' ? bpReadings.length < 3 : glucoseReadings.length < 3)}
          className={`text-sm px-4 py-2 rounded-full font-medium transition flex items-center gap-2 disabled:opacity-50 ${
            activeTab === 'BP' 
              ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' 
              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
          }`}
        >
          <BrainCircuit size={16} />
          {isAnalyzing ? 'Analyzing...' : 'AI Analysis'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-200">
        <button
          onClick={() => { setActiveTab('BP'); setAnalysis(null); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition ${
            activeTab === 'BP' 
              ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <HeartPulse size={18} />
          Blood Pressure
        </button>
        <button
          onClick={() => { setActiveTab('GLUCOSE'); setAnalysis(null); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition ${
            activeTab === 'GLUCOSE' 
              ? 'bg-emerald-50 text-emerald-600 shadow-sm' 
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Droplet size={18} />
          Blood Glucose
        </button>
      </div>

      {analysis && (
        <div className={`p-4 rounded-xl text-sm leading-relaxed border ${
          activeTab === 'BP' ? 'bg-indigo-50 border-indigo-100 text-indigo-900' : 'bg-emerald-50 border-emerald-100 text-emerald-900'
        }`}>
          <strong>Jemine Insight:</strong> {analysis}
        </div>
      )}

      {/* Chart Section */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'BP' ? (
            <LineChart data={bpReadings}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{fontSize: 10, fill: '#64748b'}} />
              <YAxis domain={[40, 180]} tick={{fontSize: 10, fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <ReferenceLine y={120} label="Sys Limit" stroke="#ef4444" strokeDasharray="3 3" fontSize={10} />
              <ReferenceLine y={80} label="Dia Limit" stroke="#3b82f6" strokeDasharray="3 3" fontSize={10} />
              <Line type="monotone" dataKey="systolic" stroke="#ef4444" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} name="Systolic" />
              <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} name="Diastolic" />
            </LineChart>
          ) : (
            <LineChart data={glucoseReadings}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{fontSize: 10, fill: '#64748b'}} />
              <YAxis domain={[50, 250]} tick={{fontSize: 10, fill: '#64748b'}} />
              <Tooltip 
                 contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <ReferenceLine y={140} label="Post-Meal Target" stroke="#f59e0b" strokeDasharray="3 3" fontSize={10} />
              <ReferenceLine y={100} label="Fasting Target" stroke="#10b981" strokeDasharray="3 3" fontSize={10} />
              <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} name="Glucose (mg/dL)" />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Input Form */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
        {activeTab === 'BP' ? (
          <>
            <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Activity size={18} className="text-indigo-600" />
              Log Blood Pressure
            </h3>
            <form onSubmit={handleBPSubmit} className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 mb-1">Systolic (mmHg)</label>
                <input
                  type="number"
                  value={systolic}
                  onChange={(e) => setSystolic(e.target.value)}
                  placeholder="120"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 mb-1">Diastolic (mmHg)</label>
                <input
                  type="number"
                  value={diastolic}
                  onChange={(e) => setDiastolic(e.target.value)}
                  placeholder="80"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg transition shadow-sm"
              >
                <Plus size={20} />
              </button>
            </form>
          </>
        ) : (
          <>
             <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Droplet size={18} className="text-emerald-600" />
              Log Blood Glucose
            </h3>
            <form onSubmit={handleGlucoseSubmit} className="flex gap-4 items-end">
              <div className="w-1/3">
                <label className="block text-xs font-medium text-slate-500 mb-1">Value (mg/dL)</label>
                <input
                  type="number"
                  value={glucoseValue}
                  onChange={(e) => setGlucoseValue(e.target.value)}
                  placeholder="95"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 mb-1">Context</label>
                <select
                  value={glucoseContext}
                  onChange={(e) => setGlucoseContext(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                >
                  <option value="Fasting">Fasting (Before Meal)</option>
                  <option value="Post-Meal">Post-Meal (2h After)</option>
                  <option value="Random">Random Check</option>
                </select>
              </div>
              <button 
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-lg transition shadow-sm"
              >
                <Plus size={20} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default HealthMonitor;
