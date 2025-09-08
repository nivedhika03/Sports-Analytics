import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  Lightbulb, 
  Trophy,
  Settings,
  Activity
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'players', label: 'Player Analysis', icon: Users },
  { id: 'comparison', label: 'Player Compare', icon: TrendingUp },
  { id: 'teams', label: 'Team Analysis', icon: Trophy },
  { id: 'strategy', label: 'Strategy', icon: Lightbulb },
  { id: 'performance', label: 'Performance', icon: Activity },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  return (
    <motion.div
      className="w-64 bg-gray-900/50 backdrop-blur-sm border-r border-gray-700 p-6"
      initial={{ x: -264 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="text-blue-400" size={32} />
        <div>
          <h1 className="text-xl font-bold text-white">Sports Analytics</h1>
          <p className="text-sm text-gray-400">Pro Dashboard</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                ${isActive 
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-700">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all duration-200">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </motion.div>
  );
};