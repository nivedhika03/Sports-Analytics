import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Target } from 'lucide-react';
import { Sport } from '../types/sports';

interface SportSelectorProps {
  selectedSport: Sport;
  onSportChange: (sport: Sport) => void;
}

const sports = [
  { id: 'cricket' as Sport, name: 'Cricket', icon: Trophy, color: 'bg-green-500' },
  { id: 'football' as Sport, name: 'Football', icon: Zap, color: 'bg-blue-500' },
  { id: 'basketball' as Sport, name: 'Basketball', icon: Target, color: 'bg-orange-500' }
];

export const SportSelector: React.FC<SportSelectorProps> = ({ selectedSport, onSportChange }) => {
  return (
    <div className="flex gap-4 mb-8">
      {sports.map((sport) => {
        const Icon = sport.icon;
        const isSelected = selectedSport === sport.id;
        
        return (
          <motion.button
            key={sport.id}
            onClick={() => onSportChange(sport.id)}
            className={`
              flex items-center gap-3 px-6 py-3 rounded-xl border-2 transition-all duration-300
              ${isSelected 
                ? `${sport.color} border-transparent text-white shadow-lg shadow-${sport.color.split('-')[1]}-500/25` 
                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-800/70'
              }
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon size={20} />
            <span className="font-semibold">{sport.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
};