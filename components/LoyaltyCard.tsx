import React from 'react';
import { Gift, Award, TrendingUp } from 'lucide-react';
import { UserProfile } from '../types';

interface LoyaltyCardProps {
  user: UserProfile;
  onViewHistory?: () => void;
  onViewRewards?: () => void;
}

const LoyaltyCard: React.FC<LoyaltyCardProps> = ({ user, onViewHistory, onViewRewards }) => {
  const nextTierPoints = user.tier === 'Bronze' ? 500 : user.tier === 'Silver' ? 1000 : 2000;
  const progress = Math.min((user.loyaltyPoints / nextTierPoints) * 100, 100);

  return (
    <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-900 opacity-20 rounded-full blur-xl"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-violet-100 text-sm font-medium uppercase tracking-wider">Jemine Rewards</h3>
            <p className="text-3xl font-bold mt-1">{user.loyaltyPoints} <span className="text-lg font-normal">pts</span></p>
          </div>
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <Award className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-violet-100 mb-1">
            <span>{user.tier} Member</span>
            <span>Next Reward: {nextTierPoints - user.loyaltyPoints} pts</span>
          </div>
          <div className="w-full bg-violet-900/30 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewRewards?.();
            }}
            className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md py-2 px-3 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
          >
            <Gift size={16} />
            Rewards
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewHistory?.();
            }}
            className="flex-1 bg-white text-violet-700 hover:bg-violet-50 py-2 px-3 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2 shadow-sm"
          >
            <TrendingUp size={16} />
            History
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCard;