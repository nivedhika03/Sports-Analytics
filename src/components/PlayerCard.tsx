import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, User, Star } from 'lucide-react';
import { Player } from '../types/sports';

interface PlayerCardProps {
  player: Player;
  onClick?: () => void;
  isSelected?: boolean;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, onClick, isSelected }) => {
  const getStatDisplay = (player: Player) => {
    switch (player.sport) {
      case 'cricket':
        return [
          { label: 'Runs', value: player.stats.runs || 0 },
          { label: 'Average', value: player.stats.average?.toFixed(1) || '0.0' },
          { label: 'Strike Rate', value: player.stats.strikeRate?.toFixed(1) || '0.0' }
        ];
      case 'football':
        return [
          { label: 'Goals', value: player.stats.goals || 0 },
          { label: 'Assists', value: player.stats.assists || 0 },
          { label: 'Pass Acc.', value: `${player.stats.passAccuracy?.toFixed(1) || '0.0'}%` }
        ];
      case 'basketball':
        return [
          { label: 'Points', value: player.stats.points?.toFixed(1) || '0.0' },
          { label: 'Rebounds', value: player.stats.rebounds?.toFixed(1) || '0.0' },
          { label: 'FG%', value: `${player.stats.fieldGoalPercentage?.toFixed(1) || '0.0'}%` }
        ];
      default:
        return [];
    }
  };

  const stats = getStatDisplay(player);

  return (
    <motion.div
      className={`
        relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300
        ${isSelected 
          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/25' 
          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600 hover:bg-gray-800/70'
        }
      `}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <User className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{player.name}</h3>
            <p className="text-gray-400 text-sm">{player.team} • {player.position}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-yellow-400">
          <Star size={16} fill="currentColor" />
          <span className="text-sm font-semibold">{player.stats.averageRating.toFixed(1)}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
        <span className="text-sm text-gray-400">{player.stats.gamesPlayed} games</span>
        <div className="flex items-center gap-1 text-green-400">
          <TrendingUp size={16} />
          <span className="text-sm font-semibold">Trending</span>
        </div>
      </div>
    </motion.div>
  );
};