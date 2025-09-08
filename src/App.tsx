import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { SportSelector } from './components/SportSelector';
import { PlayerCard } from './components/PlayerCard';
import { PlayerSelector } from './components/PlayerSelector';
import { TeamSelector } from './components/TeamSelector';
import { PerformanceChart } from './components/PerformanceChart';
import { ComparisonView } from './components/ComparisonView';
import { TeamComparison } from './components/TeamComparison';
import { StrategyRecommendations } from './components/StrategyRecommendations';
import { generateMockPlayers, generateMockTeams, generatePerformanceTrends } from './data/mockData';
import { Sport, Player, Team } from './types/sports';
import { BarChart3, Users, Trophy, TrendingUp, Lightbulb, Activity, Search } from 'lucide-react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedSport, setSelectedSport] = useState<Sport>('cricket');
  const [activeView, setActiveView] = useState('overview');
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [selectedTeams, setSelectedTeams] = useState<Team[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const players = useMemo(() => generateMockPlayers(selectedSport), [selectedSport]);
  const teams = useMemo(() => generateMockTeams(selectedSport), [selectedSport]);
  const performanceData = useMemo(() => generatePerformanceTrends(), []);

  const filteredPlayers = useMemo(() => {
    if (!searchTerm) return players;
    return players.filter(player =>
      player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.position.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [players, searchTerm]);

  const handleLogin = (credentials: { email: string; password: string }) => {
    // Simple demo authentication
    setIsAuthenticated(true);
  };

  const handlePlayerSelect = (player: Player) => {
    if (selectedPlayers.find(p => p.id === player.id)) {
      setSelectedPlayers(selectedPlayers.filter(p => p.id !== player.id));
    } else if (selectedPlayers.length < 2) {
      setSelectedPlayers([...selectedPlayers, player]);
    } else {
      setSelectedPlayers([selectedPlayers[1], player]);
    }
  };

  const handlePlayerRemove = (playerId: string) => {
    setSelectedPlayers(selectedPlayers.filter(p => p.id !== playerId));
  };

  const handleTeamSelect = (team: Team) => {
    if (selectedTeams.find(t => t.id === team.id)) {
      setSelectedTeams(selectedTeams.filter(t => t.id !== team.id));
    } else if (selectedTeams.length < 2) {
      setSelectedTeams([...selectedTeams, team]);
    } else {
      setSelectedTeams([selectedTeams[1], team]);
    }
  };

  const handleTeamRemove = (teamId: string) => {
    setSelectedTeams(selectedTeams.filter(t => t.id !== teamId));
  };

  const getViewIcon = (view: string) => {
    switch (view) {
      case 'overview': return BarChart3;
      case 'players': return Users;
      case 'comparison': return TrendingUp;
      case 'teams': return Trophy;
      case 'strategy': return Lightbulb;
      case 'performance': return Activity;
      default: return BarChart3;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderMainContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 rounded-2xl border border-blue-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Users className="text-blue-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-white">{players.length}</h3>
                <p className="text-gray-400">Active Players</p>
              </motion.div>
              
              <motion.div
                className="bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 rounded-2xl border border-green-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Trophy className="text-green-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-white">{teams.length}</h3>
                <p className="text-gray-400">Teams Analyzed</p>
              </motion.div>
              
              <motion.div
                className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-6 rounded-2xl border border-purple-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <TrendingUp className="text-purple-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-white">
                  {(players.reduce((avg, p) => avg + p.stats.averageRating, 0) / players.length || 0).toFixed(1)}
                </h3>
                <p className="text-gray-400">Avg Rating</p>
              </motion.div>
              
              <motion.div
                className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 p-6 rounded-2xl border border-orange-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Activity className="text-orange-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-white">92%</h3>
                <p className="text-gray-400">Data Accuracy</p>
              </motion.div>
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">Performance Trends</h3>
              <PerformanceChart 
                data={performanceData} 
                title="Overall Performance" 
                color="#3B82F6" 
              />
            </div>
          </div>
        );

      case 'players':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Player Analysis</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search players..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            {selectedPlayers.length > 0 && (
              <motion.div
                className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Users className="text-blue-400" size={16} />
                  <span className="text-sm font-semibold text-white">
                    Selected for Comparison ({selectedPlayers.length}/2)
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedPlayers.map((player) => (
                    <span key={player.id} className="px-3 py-1 bg-blue-500/20 rounded-lg text-sm text-white">
                      {player.name} ({player.team})
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlayers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  onClick={() => handlePlayerSelect(player)}
                  isSelected={selectedPlayers.some(p => p.id === player.id)}
                />
              ))}
            </div>
          </div>
        );

      case 'comparison':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Player Comparison</h2>
            
            <PlayerSelector
              players={players}
              selectedPlayers={selectedPlayers}
              onPlayerSelect={handlePlayerSelect}
              onPlayerRemove={handlePlayerRemove}
              maxSelections={2}
            />

            {selectedPlayers.length === 2 ? (
              <ComparisonView player1={selectedPlayers[0]} player2={selectedPlayers[1]} />
            ) : (
              <div className="bg-gray-800/50 rounded-2xl p-8 text-center border border-gray-700">
                <Users size={48} className="mx-auto mb-4 text-gray-400 opacity-50" />
                <p className="text-gray-400 mb-2">Select 2 players to compare their performance</p>
                <p className="text-sm text-gray-500">Use the search above to find and select players</p>
              </div>
            )}
          </div>
        );

      case 'teams':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Team Analysis</h2>
            
            <TeamSelector
              teams={teams}
              selectedTeams={selectedTeams}
              onTeamSelect={handleTeamSelect}
              onTeamRemove={handleTeamRemove}
              maxSelections={2}
            />

            {selectedTeams.length === 2 ? (
              <TeamComparison team1={selectedTeams[0]} team2={selectedTeams[1]} />
            ) : selectedTeams.length === 1 ? (
              <div className="bg-gray-800/50 rounded-2xl p-8 text-center border border-gray-700">
                <Trophy size={48} className="mx-auto mb-4 text-gray-400 opacity-50" />
                <p className="text-gray-400 mb-2">Select one more team to compare</p>
                <p className="text-sm text-gray-500">Choose another team from the list above</p>
              </div>
            ) : (
              <div className="bg-gray-800/50 rounded-2xl p-8 text-center border border-gray-700">
                <Trophy size={48} className="mx-auto mb-4 text-gray-400 opacity-50" />
                <p className="text-gray-400 mb-2">Select 2 teams to compare their performance</p>
                <p className="text-sm text-gray-500">Use the search above to find and select teams</p>
              </div>
            )}
          </div>
        );

      case 'strategy':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Strategy Recommendations</h2>
            {selectedTeams.length >= 2 ? (
              <StrategyRecommendations 
                sport={selectedSport} 
                team1={selectedTeams[0].name} 
                team2={selectedTeams[1].name} 
              />
            ) : (
              <div className="bg-gray-800/50 rounded-2xl p-8 text-center border border-gray-700">
                <Lightbulb size={48} className="mx-auto mb-4 text-gray-400 opacity-50" />
                <p className="text-gray-400 mb-2">Select 2 teams to get strategy recommendations</p>
                <p className="text-sm text-gray-500">Go to Team Analysis to select teams for comparison</p>
              </div>
            )}
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Performance Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">Team Performance</h3>
                <PerformanceChart 
                  data={performanceData} 
                  title="Team Rating" 
                  color="#10B981" 
                />
              </div>
              <div className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">Individual Performance</h3>
                <PerformanceChart 
                  data={performanceData.map(d => ({ ...d, value: d.value * 0.8 + 10 }))} 
                  title="Player Rating" 
                  color="#F59E0B" 
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const ViewIcon = getViewIcon(activeView);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="flex">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <ViewIcon className="text-blue-400" size={32} />
              <div>
                <h1 className="text-3xl font-bold text-white capitalize">
                  {activeView === 'overview' ? 'Dashboard Overview' : 
                   activeView === 'players' ? 'Player Analysis' :
                   activeView === 'comparison' ? 'Player Comparison' :
                   activeView === 'teams' ? 'Team Analysis' :
                   activeView === 'strategy' ? 'Strategy Recommendations' :
                   'Performance Analytics'}
                </h1>
                <p className="text-gray-400">Advanced sports analytics and insights</p>
              </div>
            </div>

            <SportSelector selectedSport={selectedSport} onSportChange={setSelectedSport} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView + selectedSport}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderMainContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;