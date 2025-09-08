export type Sport = 'cricket' | 'football' | 'basketball';

export interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  age: number;
  sport: Sport;
  stats: PlayerStats;
  image?: string;
}

export interface PlayerStats {
  // Common stats
  gamesPlayed: number;
  averageRating: number;
  
  // Cricket specific
  runs?: number;
  wickets?: number;
  average?: number;
  strikeRate?: number;
  economy?: number;
  
  // Football specific
  goals?: number;
  assists?: number;
  passAccuracy?: number;
  tackles?: number;
  interceptions?: number;
  
  // Basketball specific
  points?: number;
  rebounds?: number;
  steals?: number;
  blocks?: number;
  fieldGoalPercentage?: number;
  threePointPercentage?: number;
}

export interface Team {
  id: string;
  name: string;
  sport: Sport;
  players: Player[];
  stats: TeamStats;
  logo?: string;
}

export interface TeamStats {
  wins: number;
  losses: number;
  winPercentage: number;
  averageScore: number;
  averageConceded: number;
  
  // Sport specific aggregates
  totalRuns?: number;
  totalWickets?: number;
  totalGoals?: number;
  totalAssists?: number;
  totalPoints?: number;
  totalRebounds?: number;
}

export interface Match {
  id: string;
  sport: Sport;
  team1: string;
  team2: string;
  date: string;
  score1: number;
  score2: number;
  winner: string;
  venue: string;
}

export interface PerformanceTrend {
  date: string;
  value: number;
  label: string;
}

export interface Comparison {
  player1: Player;
  player2: Player;
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  player1Value: number;
  player2Value: number;
  unit?: string;
  betterHigher: boolean;
}

export interface StrategyRecommendation {
  id: string;
  title: string;
  description: string;
  confidence: number;
  category: 'offense' | 'defense' | 'formation' | 'substitution';
  keyInsights: string[];
}