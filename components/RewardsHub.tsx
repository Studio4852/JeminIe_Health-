import React, { useState, useEffect } from 'react';
import { Gift, Clock, CheckCircle, Lock, TrendingUp, AlertCircle, X, QrCode } from 'lucide-react';
import { UserProfile, RewardItem } from '../types';
import LoyaltyCard from './LoyaltyCard';

interface RewardsHubProps {
  user: UserProfile;
  onRedeem: (reward: RewardItem) => void;
  initialTab?: 'catalog' | 'history';
}

const AVAILABLE_REWARDS: RewardItem[] = [
  { id: 'r1', title: '₦2,500 Pharmacy Voucher', cost: 500, description: 'Valid for in-store purchases', icon: '💰' },
  { id: 'r2', title: 'Vitamin C Immune Pack', cost: 800, description: '30-day supply (1000mg)', icon: '🍊' },
  { id: 'r3', title: 'Digital BP Monitor', cost: 3000, description: 'Omron Basic Upper Arm Monitor', icon: '💓' },
  { id: 'r4', title: 'Free Home Delivery', cost: 200, description: 'Next refill delivery fee waived', icon: '🚚' },
];

const RewardsHub: React.FC<RewardsHubProps> = ({ user, onRedeem, initialTab = 'catalog' }) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'history'>(initialTab);
  const [confirmReward, setConfirmReward] = useState<RewardItem | null>(null);
  const [redemptionSuccess, setRedemptionSuccess] = useState<{reward: RewardItem, code: string} | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const handleInitiateRedeem = (reward: RewardItem) => {
    setConfirmReward(reward);
  };

  const handleConfirmRedeem = () => {
    if (confirmReward) {
      const code = `JEM-${Math.floor(100000 + Math.random() * 900000)}`;
      onRedeem(confirmReward);
      setRedemptionSuccess({ reward: confirmReward, code });
      setConfirmReward(null);
    }
  };

  const closeSuccess = () => {
    setRedemptionSuccess(null);
    setActiveTab('history');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <h2 className="text-2xl font-bold text-slate-800">My Rewards</h2>
      
      <LoyaltyCard user={user} />

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex-1 py-4 text-sm font-medium transition flex items-center justify-center gap-2 ${activeTab === 'catalog' ? 'text-violet-600 border-b-2 border-violet-600 bg-violet-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Gift size={18} />
            Redeem Points
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-4 text-sm font-medium transition flex items-center justify-center gap-2 ${activeTab === 'history' ? 'text-violet-600 border-b-2 border-violet-600 bg-violet-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Clock size={18} />
            Points History
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'catalog' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {AVAILABLE_REWARDS.map(reward => {
                const canAfford = user.loyaltyPoints >= reward.cost;
                return (
                  <div key={reward.id} className={`border rounded-xl p-4 flex flex-col justify-between relative transition-all ${canAfford ? 'border-slate-200 bg-white hover:border-violet-300 hover:shadow-md' : 'border-slate-100 bg-slate-50 opacity-80'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-3xl">{reward.icon}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${canAfford ? 'bg-violet-100 text-violet-700' : 'bg-slate-200 text-slate-500'}`}>
                        {reward.cost} pts
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{reward.title}</h4>
                      <p className="text-xs text-slate-500 mb-4">{reward.description}</p>
                      
                      <button
                        onClick={() => canAfford && handleInitiateRedeem(reward)}
                        disabled={!canAfford}
                        className={`w-full py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition ${
                          canAfford 
                            ? 'bg-violet-600 text-white hover:bg-violet-700 shadow-sm' 
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Redeem Now' : (
                          <>
                            <Lock size={14} />
                            {reward.cost - user.loyaltyPoints} more needed
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {user.rewardHistory.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  <Clock size={40} className="mx-auto mb-2 opacity-50" />
                  <p>No activity yet. Start adhering to your meds to earn!</p>
                </div>
              ) : (
                user.rewardHistory.slice().reverse().map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 rounded-lg transition">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'EARNED' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                        {item.type === 'EARNED' ? <TrendingUp size={18} /> : <Gift size={18} />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 text-sm">{item.description}</p>
                        <p className="text-xs text-slate-400">{item.date}</p>
                      </div>
                    </div>
                    <span className={`font-bold text-sm ${item.type === 'EARNED' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {item.type === 'EARNED' ? '+' : '-'}{item.points}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmReward && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-violet-50 rounded-full flex items-center justify-center text-violet-600">
                <AlertCircle size={24} />
              </div>
              <button onClick={() => setConfirmReward(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2">Redeem Reward?</h3>
            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
              Are you sure you want to use <span className="font-bold text-violet-600">{confirmReward.cost} points</span> to redeem the <span className="font-bold text-slate-800">{confirmReward.title}</span>?
            </p>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setConfirmReward(null)} 
                className="flex-1 py-3 rounded-xl bg-slate-100 font-bold text-slate-600 hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmRedeem} 
                className="flex-1 py-3 rounded-xl bg-violet-600 font-bold text-white hover:bg-violet-700 transition shadow-lg shadow-violet-500/30"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success QR Modal */}
      {redemptionSuccess && (
        <div className="fixed inset-0 bg-slate-900/80 z-[60] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl text-center scale-100 animate-in zoom-in-95 duration-300 relative">
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                <CheckCircle size={48} className="text-white" />
             </div>
             <div className="mt-8">
               <h3 className="text-2xl font-bold text-slate-800">Redemption Successful!</h3>
               <p className="text-slate-500 mt-2 text-sm">{redemptionSuccess.reward.title}</p>
             </div>

             <div className="my-8 bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center">
                <QrCode size={120} className="text-slate-800" />
                <p className="mt-4 font-mono font-bold text-lg text-slate-700 tracking-widest">{redemptionSuccess.code}</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase">Show this to Pharmacist</p>
             </div>

             <button 
              onClick={closeSuccess}
              className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition"
             >
               Close & View Wallet
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RewardsHub;