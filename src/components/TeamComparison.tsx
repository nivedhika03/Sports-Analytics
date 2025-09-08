import React from 'react';
import { motion } from 'framer-motion';
import { Team } from '../types/sports';
import { Trophy, TrendingUp, Users, Target } from 'lucide-react';

interface TeamComparisonProps {
  team1: Team;
  team2: Team;
}

export const TeamComparison: React.FC<TeamComparisonProps> = ({ team1, team2 }) => {
  const getTeamMetrics = (team: Team) => {
    const base = [
      { label: 'Win Rate', value: `${team.stats.winPercentage.toFixed(1)}%`, icon: Trophy },
      { label: 'Avg Score', value: team.stats.averageScore.toFixed(1), icon: Target },
      { label: 'Players', value: team.players.length.toString(), icon: Users }
    ];

    if (team.sport === 'cricket') {
      return [
        ...base,
        { label: 'Total Runs', value: team.stats.totalRuns?.toLocaleString() || '0', icon: TrendingUp },
        { label: 'Total Wickets', value: team.stats.totalWickets?.toString() || '0', icon: Target }
      ];
    } else if (team.sport === 'football') {
      return [
        ...base,
        { label: 'Total Goals', value: team.stats.totalGoals?.toString() || '0', icon: Target },
        { label: 'Total Assists', value: team.stats.totalAssists?.toString() || '0', icon: TrendingUp }
      ];
    } else if (team.sport === 'basketball') {
      return [
        ...base,
        { label: 'Total Points', value: team.stats.totalPoints?.toLocaleString() || '0', icon: Target },
        { label: 'Total Rebounds', value: team.stats.totalRebounds?.toLocaleString() || '0', icon: TrendingUp }
      ];
    }

    return base;
  };

  const team1Metrics = getTeamMetrics(team1);
  const team2Metrics = getTeamMetrics(team2);

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {[team1, team2].map((team, teamIndex) => {
        const metrics = teamIndex === 0 ? team1Metrics : team2Metrics;
        const isWinner = team.stats.winPercentage > (teamIndex === 0 ? team2.stats.winPercentage : team1.stats.winPercentage);
        
        return (
          <motion.div
            key={team.id}
            className={`
              p-6 rounded-2xl border-2 transition-all duration-300
              ${isWinner 
                ? 'border-green-500 bg-green-500/10 shadow-lg shadow-green-500/25' 
                : 'border-gray-700 bg-gray-800/50'
              }
            `}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Trophy className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{team.name}</h3>
                <p className="text-gray-400 capitalize">{team.sport}</p>
                {isWinner && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-green-400 bg-green-400/20 rounded-full mt-1">
                    <Trophy size={12} />
                    Leading
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    className="p-4 bg-gray-900/50 rounded-xl"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: teamIndex * 0.1 + index * 0.05 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={16} className="text-blue-400" />
                      <span className="text-sm text-gray-400">{metric.label}</span>
                    </div>
                    <p className="text-xl font-bold text-white">{metric.value}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Record</span>
                <span className="text-lg font-semibold text-white">
                  {team.stats.wins}W - {team.stats.losses}L
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};