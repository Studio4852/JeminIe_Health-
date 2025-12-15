import React, { useState } from 'react';
import { X, Star, MessageSquare } from 'lucide-react';
import { SurveyQuestion } from '../types';

interface SurveyModalProps {
  onClose: () => void;
  onComplete: (points: number) => void;
}

const SurveyModal: React.FC<SurveyModalProps> = ({ onClose, onComplete }) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [step, setStep] = useState(1);

  const handleSubmit = () => {
    // Simulate API call
    onComplete(50); // Award 50 points
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 p-6 text-white text-center">
          <MessageSquare size={32} className="mx-auto mb-2 opacity-90" />
          <h3 className="text-xl font-bold">Monthly Check-in</h3>
          <p className="text-indigo-100 text-sm">Help us improve your care experience</p>
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div className="text-center">
              <p className="font-medium text-slate-800 mb-4">How helpful have the medication reminders been for you?</p>
              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`transition ${star <= rating ? 'text-amber-400 scale-110' : 'text-slate-200 hover:text-amber-200'}`}
                  >
                    <Star size={32} fill="currentColor" />
                  </button>
                ))}
              </div>
              <button 
                disabled={rating === 0}
                onClick={() => setStep(2)}
                className="w-full py-3 bg-violet-600 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl transition"
              >
                Next
              </button>
            </div>
          ) : (
            <div>
              <p className="font-medium text-slate-800 mb-2">Any specific side effects or issues?</p>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl h-24 mb-6 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                placeholder="I felt a bit dizzy after the morning dose..."
              />
              <div className="flex gap-3">
                 <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl"
                >
                  Back
                </button>
                <button 
                  onClick={handleSubmit}
                  className="flex-1 py-3 bg-violet-600 text-white font-bold rounded-xl shadow-lg shadow-violet-500/30"
                >
                  Submit & Earn
                </button>
              </div>
            </div>
          )}
        </div>
        
        <button onClick={onClose} className="absolute top-4 right-4 text-white/60 hover:text-white">
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default SurveyModal;