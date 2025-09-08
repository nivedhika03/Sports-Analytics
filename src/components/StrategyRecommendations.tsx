import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Shield, Zap, Users, ArrowRight } from 'lucide-react';
import { StrategyRecommendation } from '../types/sports';

interface StrategyRecommendationsProps {
  sport: string;
  team1: string;
  team2: string;
}

export const StrategyRecommendations: React.FC<StrategyRecommendationsProps> = ({ 
  sport, 
  team1, 
  team2 
}) => {
  const generateRecommendations = (): StrategyRecommendation[] => {
    const baseRecommendations = [
      {
        id: '1',
        title: 'Focus on Set Pieces',
        description: `${team1} should leverage their superior set piece conversion rate against ${team2}`,
        confidence: 87,
        category: 'offense' as const,
        keyInsights: [
          'Historical 23% higher success rate on set pieces',
          'Opponent weak on aerial duels in defensive third',
          'Corner kick conversion rate advantage'
        ]
      },
      {
        id: '2',  
        title: 'Defensive Formation Adjustment',
        description: `Switch to 5-3-2 formation to counter ${team2}'s wing play tactics`,
        confidence: 92,
        category: 'formation' as const,
        keyInsights: [
          '78% of opponent goals come from wing attacks',
          'Formation provides better wide area coverage',
          'Allows counter-attacking opportunities'
        ]
      },
      {
        id: '3',
        title: 'Key Player Marking',
        description: `Assign dedicated marker to neutralize ${team2}'s top performer`,
        confidence: 85,
        category: 'defense' as const,
        keyInsights: [
          'Target player responsible for 45% of team output',
          'Man-marking reduces effectiveness by 31%',
          'Historical success with this strategy'
        ]
      },
      {
        id: '4',
        title: 'Strategic Substitution Window',
        description: 'Optimal substitution timing between 60-70 minutes for maximum impact',
        confidence: 79,
        category: 'substitution' as const,
        keyInsights: [
          'Opponent fatigue patterns peak at 65 minutes',
          'Fresh legs provide 22% performance boost',
          'Historical momentum shift advantage'
        ]
      }
    ];

    return baseRecommendations;
  };

  const recommendations = generateRecommendations();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'offense': return Zap;
      case 'defense': return Shield;
      case 'formation': return Users;
      case 'substitution': return ArrowRight;
      default: return Lightbulb;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'offense': return 'text-red-400 bg-red-400/20';
      case 'defense': return 'text-blue-400 bg-blue-400/20';
      case 'formation': return 'text-purple-400 bg-purple-400/20';
      case 'substitution': return 'text-yellow-400 bg-yellow-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="text-yellow-400" size={24} />
        <h3 className="text-xl font-bold text-white">Strategy Recommendations</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendations.map((rec, index) => {
          const Icon = getCategoryIcon(rec.category);
          const colorClass = getCategoryColor(rec.category);
          
          return (
            <motion.div
              key={rec.id}
              className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${colorClass}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{rec.title}</h4>
                    <span className="text-xs text-gray-400 capitalize">{rec.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className="text-sm font-semibold text-green-400">{rec.confidence}%</span>
                </div>
              </div>

              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {rec.description}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Key Insights
                </p>
                {rec.keyInsights.map((insight, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1 h-1 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <p className="text-xs text-gray-400">{insight}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="h-2 bg-gradient-to-r from-blue-500 to-green-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${rec.confidence}%` }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Confidence Level</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};