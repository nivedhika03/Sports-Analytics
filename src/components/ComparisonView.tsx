import React from 'react';
import { motion } from 'framer-motion';
import { Player, ComparisonMetric } from '../types/sports';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ComparisonViewProps {
  player1: Player;
  player2: Player;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ player1, player2 }) => {
  const generateComparison = (p1: Player, p2: Player): ComparisonMetric[] => {
    const commonMetrics = [
      {
        name: 'Games Played',
        player1Value: p1.stats.gamesPlayed,
        player2Value: p2.stats.gamesPlayed,
        betterHigher: true
      },
      {
        name: 'Average Rating',
        player1Value: p1.stats.averageRating,
        player2Value: p2.stats.averageRating,
        betterHigher: true
      }
    ];

    let sportSpecific: ComparisonMetric[] = [];

    if (p1.sport === 'cricket' && p2.sport === 'cricket') {
      sportSpecific = [
        {
          name: 'Runs',
          player1Value: p1.stats.runs || 0,
          player2Value: p2.stats.runs || 0,
          betterHigher: true
        },
        {
          name: 'Average',
          player1Value: p1.stats.average || 0,
          player2Value: p2.stats.average || 0,
          betterHigher: true
        },
        {
          name: 'Strike Rate',
          player1Value: p1.stats.strikeRate || 0,
          player2Value: p2.stats.strikeRate || 0,
          betterHigher: true
        }
      ];
    } else if (p1.sport === 'football' && p2.sport === 'football') {
      sportSpecific = [
        {
          name: 'Goals',
          player1Value: p1.stats.goals || 0,
          player2Value: p2.stats.goals || 0,
          betterHigher: true
        },
        {
          name: 'Assists',
          player1Value: p1.stats.assists || 0,
          player2Value: p2.stats.assists || 0,
          betterHigher: true
        },
        {
          name: 'Pass Accuracy',
          player1Value: p1.stats.passAccuracy || 0,
          player2Value: p2.stats.passAccuracy || 0,
          unit: '%',
          betterHigher: true
        }
      ];
    } else if (p1.sport === 'basketball' && p2.sport === 'basketball') {
      sportSpecific = [
        {
          name: 'Points',
          player1Value: p1.stats.points || 0,
          player2Value: p2.stats.points || 0,
          betterHigher: true
        },
        {
          name: 'Rebounds',
          player1Value: p1.stats.rebounds || 0,
          player2Value: p2.stats.rebounds || 0,
          betterHigher: true
        },
        {
          name: 'Field Goal %',
          player1Value: p1.stats.fieldGoalPercentage || 0,
          player2Value: p2.stats.fieldGoalPercentage || 0,
          unit: '%',
          betterHigher: true
        }
      ];
    }

    return [...commonMetrics, ...sportSpecific];
  };

  const metrics = generateComparison(player1, player2);

  const getComparisonIcon = (p1Value: number, p2Value: number, betterHigher: boolean) => {
    const diff = p1Value - p2Value;
    if (Math.abs(diff) < 0.1) return <Minus className="text-gray-400" size={16} />;
    
    const p1Better = betterHigher ? diff > 0 : diff < 0;
    return p1Better ? 
      <TrendingUp className="text-green-400" size={16} /> : 
      <TrendingDown className="text-red-400" size={16} />;
  };

  return (
    <motion.div
      className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-xl font-bold text-white mb-6">Player Comparison</h3>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <h4 className="text-lg font-semibold text-white mb-2">{player1.name}</h4>
          <p className="text-gray-400 text-sm">{player1.team}</p>
        </div>
        <div className="text-center">
          <h4 className="text-lg font-semibold text-gray-400 mb-2">Metrics</h4>
        </div>
        <div className="text-center">
          <h4 className="text-lg font-semibold text-white mb-2">{player2.name}</h4>
          <p className="text-gray-400 text-sm">{player2.team}</p>
        </div>
      </div>

      <div className="space-y-4">
        {metrics.map((metric, index) => {
          const p1Better = metric.betterHigher ? 
            metric.player1Value > metric.player2Value : 
            metric.player1Value < metric.player2Value;
            
          return (
            <motion.div
              key={index}
              className="grid grid-cols-3 gap-4 items-center py-3 border-b border-gray-700/50"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`text-right font-semibold ${p1Better ? 'text-green-400' : 'text-white'}`}>
                {metric.player1Value.toFixed(1)}{metric.unit || ''}
              </div>
              <div className="flex items-center justify-center gap-2">
                {getComparisonIcon(metric.player1Value, metric.player2Value, metric.betterHigher)}
                <span className="text-sm text-gray-400">{metric.name}</span>
              </div>
              <div className={`text-left font-semibold ${!p1Better ? 'text-green-400' : 'text-white'}`}>
                {metric.player2Value.toFixed(1)}{metric.unit || ''}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};