import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Users, Check } from 'lucide-react';
import { Player } from '../types/sports';

interface PlayerSelectorProps {
  players: Player[];
  selectedPlayers: Player[];
  onPlayerSelect: (player: Player) => void;
  onPlayerRemove: (playerId: string) => void;
  maxSelections?: number;
}

export const PlayerSelector: React.FC<PlayerSelectorProps> = ({
  players,
  selectedPlayers,
  onPlayerSelect,
  onPlayerRemove,
  maxSelections = 2
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isPlayerSelected = (playerId: string) => 
    selectedPlayers.some(p => p.id === playerId);

  const canSelectMore = selectedPlayers.length < maxSelections;

  return (
    <div className="relative">
      {/* Selected Players Display */}
      {selectedPlayers.length > 0 && (
        <motion.div
          className="mb-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Users className="text-blue-400" size={16} />
            <span className="text-sm font-semibold text-white">
              Selected for Comparison ({selectedPlayers.length}/{maxSelections})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedPlayers.map((player) => (
              <motion.div
                key={player.id}
                className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <span className="text-sm font-medium text-white">{player.name}</span>
                <span className="text-xs text-gray-400">({player.team})</span>
                <button
                  onClick={() => onPlayerRemove(player.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Search Input */}
      <div className="relative mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search players by name, team, or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsOpen(true)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
      </div>

      {/* Player List */}
      <AnimatePresence>
        {(isOpen || searchTerm) && (
          <motion.div
            className="bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl max-h-96 overflow-y-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {filteredPlayers.length > 0 ? (
              <div className="p-2">
                {filteredPlayers.map((player, index) => {
                  const isSelected = isPlayerSelected(player.id);
                  const canSelect = canSelectMore || isSelected;
                  
                  return (
                    <motion.button
                      key={player.id}
                      onClick={() => {
                        if (isSelected) {
                          onPlayerRemove(player.id);
                        } else if (canSelect) {
                          onPlayerSelect(player);
                        }
                      }}
                      disabled={!canSelect && !isSelected}
                      className={`
                        w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200
                        ${isSelected 
                          ? 'bg-blue-500/20 border border-blue-500/30 text-white' 
                          : canSelect
                            ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                            : 'text-gray-500 cursor-not-allowed opacity-50'
                        }
                      `}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                          {player.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="text-left">
                          <p className="font-semibold">{player.name}</p>
                          <p className="text-sm opacity-75">{player.team} • {player.position}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-sm font-semibold">{player.stats.averageRating.toFixed(1)}</p>
                          <p className="text-xs opacity-75">Rating</p>
                        </div>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-400">
                <Users size={48} className="mx-auto mb-4 opacity-50" />
                <p>No players found matching your search</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};