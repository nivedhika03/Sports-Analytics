import { Player, Team, Match, Sport } from '../types/sports';

export const generateMockPlayers = (sport: Sport): Player[] => {
  const cricketPlayers: Player[] = [
    // India
    {
      id: '1',
      name: 'Virat Kohli',
      team: 'India',
      position: 'Batsman',
      age: 35,
      sport: 'cricket',
      stats: {
        gamesPlayed: 120,
        averageRating: 9.2,
        runs: 12500,
        average: 52.5,
        strikeRate: 92.8,
        wickets: 4
      }
    },
    {
      id: '2',
      name: 'Jasprit Bumrah',
      team: 'India',
      position: 'Bowler',
      age: 30,
      sport: 'cricket',
      stats: {
        gamesPlayed: 85,
        averageRating: 8.9,
        runs: 150,
        wickets: 140,
        economy: 4.2,
        average: 22.1
      }
    },
    {
      id: '3',
      name: 'Rohit Sharma',
      team: 'India',
      position: 'Batsman',
      age: 36,
      sport: 'cricket',
      stats: {
        gamesPlayed: 135,
        averageRating: 8.8,
        runs: 11800,
        average: 48.2,
        strikeRate: 95.4,
        wickets: 8
      }
    },
    {
      id: '4',
      name: 'Ravindra Jadeja',
      team: 'India',
      position: 'All-rounder',
      age: 35,
      sport: 'cricket',
      stats: {
        gamesPlayed: 98,
        averageRating: 8.6,
        runs: 2850,
        wickets: 95,
        economy: 4.8,
        average: 32.5
      }
    },
    // Pakistan
    {
      id: '5',
      name: 'Babar Azam',
      team: 'Pakistan',
      position: 'Batsman',
      age: 29,
      sport: 'cricket',
      stats: {
        gamesPlayed: 95,
        averageRating: 9.0,
        runs: 8500,
        average: 48.9,
        strikeRate: 88.5,
        wickets: 0
      }
    },
    {
      id: '6',
      name: 'Shaheen Afridi',
      team: 'Pakistan',
      position: 'Bowler',
      age: 24,
      sport: 'cricket',
      stats: {
        gamesPlayed: 78,
        averageRating: 8.7,
        runs: 85,
        wickets: 125,
        economy: 4.8,
        average: 24.3
      }
    },
    {
      id: '7',
      name: 'Mohammad Rizwan',
      team: 'Pakistan',
      position: 'Wicket-keeper',
      age: 31,
      sport: 'cricket',
      stats: {
        gamesPlayed: 82,
        averageRating: 8.5,
        runs: 4200,
        average: 42.8,
        strikeRate: 89.2,
        wickets: 0
      }
    },
    // Australia
    {
      id: '8',
      name: 'Steve Smith',
      team: 'Australia',
      position: 'Batsman',
      age: 34,
      sport: 'cricket',
      stats: {
        gamesPlayed: 105,
        averageRating: 9.1,
        runs: 11200,
        average: 54.8,
        strikeRate: 89.2,
        wickets: 1
      }
    },
    {
      id: '9',
      name: 'Pat Cummins',
      team: 'Australia',
      position: 'Bowler',
      age: 31,
      sport: 'cricket',
      stats: {
        gamesPlayed: 88,
        averageRating: 8.8,
        runs: 180,
        wickets: 145,
        economy: 4.3,
        average: 22.5
      }
    },
    {
      id: '10',
      name: 'David Warner',
      team: 'Australia',
      position: 'Batsman',
      age: 37,
      sport: 'cricket',
      stats: {
        gamesPlayed: 128,
        averageRating: 8.7,
        runs: 10500,
        average: 45.2,
        strikeRate: 94.8,
        wickets: 0
      }
    },
    {
      id: '11',
      name: 'Mitchell Starc',
      team: 'Australia',
      position: 'Bowler',
      age: 34,
      sport: 'cricket',
      stats: {
        gamesPlayed: 95,
        averageRating: 8.6,
        runs: 125,
        wickets: 158,
        economy: 4.6,
        average: 23.8
      }
    },
    // England
    {
      id: '12',
      name: 'Joe Root',
      team: 'England',
      position: 'Batsman',
      age: 33,
      sport: 'cricket',
      stats: {
        gamesPlayed: 115,
        averageRating: 8.9,
        runs: 10500,
        average: 49.8,
        strikeRate: 87.6,
        wickets: 3
      }
    },
    {
      id: '13',
      name: 'James Anderson',
      team: 'England',
      position: 'Bowler',
      age: 41,
      sport: 'cricket',
      stats: {
        gamesPlayed: 125,
        averageRating: 8.5,
        runs: 95,
        wickets: 195,
        economy: 4.1,
        average: 21.8
      }
    },
    {
      id: '14',
      name: 'Ben Stokes',
      team: 'England',
      position: 'All-rounder',
      age: 32,
      sport: 'cricket',
      stats: {
        gamesPlayed: 102,
        averageRating: 8.8,
        runs: 4850,
        wickets: 78,
        economy: 5.2,
        average: 35.4
      }
    },
    {
      id: '15',
      name: 'Jos Buttler',
      team: 'England',
      position: 'Wicket-keeper',
      age: 33,
      sport: 'cricket',
      stats: {
        gamesPlayed: 98,
        averageRating: 8.4,
        runs: 4200,
        average: 38.5,
        strikeRate: 118.2,
        wickets: 0
      }
    },
    // New Zealand
    {
      id: '16',
      name: 'Kane Williamson',
      team: 'New Zealand',
      position: 'Batsman',
      age: 33,
      sport: 'cricket',
      stats: {
        gamesPlayed: 110,
        averageRating: 8.8,
        runs: 9800,
        average: 47.2,
        strikeRate: 85.4,
        wickets: 2
      }
    },
    {
      id: '17',
      name: 'Trent Boult',
      team: 'New Zealand',
      position: 'Bowler',
      age: 34,
      sport: 'cricket',
      stats: {
        gamesPlayed: 92,
        averageRating: 8.6,
        runs: 120,
        wickets: 158,
        economy: 4.5,
        average: 23.8
      }
    },
    {
      id: '18',
      name: 'Devon Conway',
      team: 'New Zealand',
      position: 'Batsman',
      age: 32,
      sport: 'cricket',
      stats: {
        gamesPlayed: 45,
        averageRating: 8.3,
        runs: 2100,
        average: 42.8,
        strikeRate: 88.5,
        wickets: 0
      }
    },
    // West Indies
    {
      id: '19',
      name: 'Nicholas Pooran',
      team: 'West Indies',
      position: 'Wicket-keeper',
      age: 28,
      sport: 'cricket',
      stats: {
        gamesPlayed: 68,
        averageRating: 8.2,
        runs: 2850,
        average: 38.4,
        strikeRate: 125.8,
        wickets: 0
      }
    },
    {
      id: '20',
      name: 'Jason Holder',
      team: 'West Indies',
      position: 'All-rounder',
      age: 32,
      sport: 'cricket',
      stats: {
        gamesPlayed: 85,
        averageRating: 8.1,
        runs: 2200,
        wickets: 95,
        economy: 4.9,
        average: 28.5
      }
    },
    {
      id: '21',
      name: 'Shimron Hetmyer',
      team: 'West Indies',
      position: 'Batsman',
      age: 27,
      sport: 'cricket',
      stats: {
        gamesPlayed: 72,
        averageRating: 7.9,
        runs: 2650,
        average: 35.8,
        strikeRate: 102.4,
        wickets: 0
      }
    }
  ];

  const footballPlayers: Player[] = [
    {
      id: '22',
      name: 'Cristiano Ronaldo',
      team: 'Al Nassr',
      position: 'Forward',
      age: 39,
      sport: 'football',
      stats: {
        gamesPlayed: 42,
        averageRating: 9.4,
        goals: 44,
        assists: 13,
        passAccuracy: 84.2,
        tackles: 8
      }
    },
    {
      id: '23',
      name: 'Lionel Messi',
      team: 'Inter Miami',
      position: 'Forward',
      age: 36,
      sport: 'football',
      stats: {
        gamesPlayed: 45,
        averageRating: 9.5,
        goals: 32,
        assists: 18,
        passAccuracy: 89.5,
        tackles: 15
      }
    },
    {
      id: '24',
      name: 'Kevin De Bruyne',
      team: 'Manchester City',
      position: 'Midfielder',
      age: 32,
      sport: 'football',
      stats: {
        gamesPlayed: 38,
        averageRating: 8.8,
        goals: 12,
        assists: 25,
        passAccuracy: 92.1,
        tackles: 42
      }
    },
    {
      id: '25',
      name: 'Erling Haaland',
      team: 'Manchester City',
      position: 'Forward',
      age: 24,
      sport: 'football',
      stats: {
        gamesPlayed: 40,
        averageRating: 9.1,
        goals: 45,
        assists: 8,
        passAccuracy: 82.3,
        tackles: 12
      }
    },
    {
      id: '26',
      name: 'Kylian Mbappé',
      team: 'Real Madrid',
      position: 'Forward',
      age: 25,
      sport: 'football',
      stats: {
        gamesPlayed: 42,
        averageRating: 9.3,
        goals: 38,
        assists: 12,
        passAccuracy: 85.7,
        tackles: 18
      }
    },
    {
      id: '27',
      name: 'Virgil van Dijk',
      team: 'Liverpool',
      position: 'Defender',
      age: 32,
      sport: 'football',
      stats: {
        gamesPlayed: 35,
        averageRating: 8.6,
        goals: 4,
        assists: 2,
        passAccuracy: 94.2,
        tackles: 68
      }
    },
    {
      id: '28',
      name: 'Mohamed Salah',
      team: 'Liverpool',
      position: 'Forward',
      age: 31,
      sport: 'football',
      stats: {
        gamesPlayed: 39,
        averageRating: 8.9,
        goals: 28,
        assists: 15,
        passAccuracy: 83.4,
        tackles: 22
      }
    },
    {
      id: '29',
      name: 'Luka Modrić',
      team: 'Real Madrid',
      position: 'Midfielder',
      age: 38,
      sport: 'football',
      stats: {
        gamesPlayed: 36,
        averageRating: 8.7,
        goals: 6,
        assists: 14,
        passAccuracy: 91.8,
        tackles: 45
      }
    },
    {
      id: '30',
      name: 'Robert Lewandowski',
      team: 'Barcelona',
      position: 'Forward',
      age: 35,
      sport: 'football',
      stats: {
        gamesPlayed: 41,
        averageRating: 8.8,
        goals: 35,
        assists: 9,
        passAccuracy: 81.2,
        tackles: 16
      }
    },
    {
      id: '31',
      name: 'Pedri',
      team: 'Barcelona',
      position: 'Midfielder',
      age: 21,
      sport: 'football',
      stats: {
        gamesPlayed: 34,
        averageRating: 8.4,
        goals: 8,
        assists: 12,
        passAccuracy: 93.5,
        tackles: 38
      }
    },
    {
      id: '32',
      name: 'Neymar Jr',
      team: 'Al Hilal',
      position: 'Forward',
      age: 32,
      sport: 'football',
      stats: {
        gamesPlayed: 28,
        averageRating: 8.5,
        goals: 22,
        assists: 16,
        passAccuracy: 87.3,
        tackles: 19
      }
    },
    {
      id: '33',
      name: 'Vinicius Jr',
      team: 'Real Madrid',
      position: 'Forward',
      age: 24,
      sport: 'football',
      stats: {
        gamesPlayed: 39,
        averageRating: 8.9,
        goals: 24,
        assists: 11,
        passAccuracy: 82.1,
        tackles: 16
      }
    }
  ];

  const basketballPlayers: Player[] = [
    {
      id: '34',
      name: 'LeBron James',
      team: 'Los Angeles Lakers',
      position: 'Forward',
      age: 39,
      sport: 'basketball',
      stats: {
        gamesPlayed: 71,
        averageRating: 9.3,
        points: 25.7,
        rebounds: 7.3,
        steals: 1.3,
        blocks: 0.5,
        fieldGoalPercentage: 54.0
      }
    },
    {
      id: '35',
      name: 'Stephen Curry',
      team: 'Golden State Warriors',
      position: 'Guard',
      age: 35,
      sport: 'basketball',
      stats: {
        gamesPlayed: 74,
        averageRating: 9.0,
        points: 26.4,
        rebounds: 4.5,
        steals: 0.9,
        blocks: 0.4,
        threePointPercentage: 42.7
      }
    },
    {
      id: '36',
      name: 'Giannis Antetokounmpo',
      team: 'Milwaukee Bucks',
      position: 'Forward',
      age: 29,
      sport: 'basketball',
      stats: {
        gamesPlayed: 73,
        averageRating: 9.4,
        points: 31.1,
        rebounds: 11.8,
        steals: 1.2,
        blocks: 1.1,
        fieldGoalPercentage: 55.3
      }
    },
    {
      id: '37',
      name: 'Luka Dončić',
      team: 'Dallas Mavericks',
      position: 'Guard',
      age: 25,
      sport: 'basketball',
      stats: {
        gamesPlayed: 70,
        averageRating: 9.2,
        points: 32.4,
        rebounds: 8.6,
        steals: 1.4,
        blocks: 0.5,
        fieldGoalPercentage: 48.7
      }
    },
    {
      id: '38',
      name: 'Jayson Tatum',
      team: 'Boston Celtics',
      position: 'Forward',
      age: 26,
      sport: 'basketball',
      stats: {
        gamesPlayed: 74,
        averageRating: 8.9,
        points: 26.9,
        rebounds: 8.1,
        steals: 1.1,
        blocks: 0.6,
        fieldGoalPercentage: 47.1
      }
    },
    {
      id: '39',
      name: 'Nikola Jokić',
      team: 'Denver Nuggets',
      position: 'Center',
      age: 29,
      sport: 'basketball',
      stats: {
        gamesPlayed: 79,
        averageRating: 9.5,
        points: 26.4,
        rebounds: 12.4,
        steals: 1.3,
        blocks: 0.9,
        fieldGoalPercentage: 58.3
      }
    },
    {
      id: '40',
      name: 'Joel Embiid',
      team: 'Philadelphia 76ers',
      position: 'Center',
      age: 30,
      sport: 'basketball',
      stats: {
        gamesPlayed: 39,
        averageRating: 9.1,
        points: 34.7,
        rebounds: 11.0,
        steals: 1.2,
        blocks: 1.7,
        fieldGoalPercentage: 52.9
      }
    },
    {
      id: '41',
      name: 'Shai Gilgeous-Alexander',
      team: 'Oklahoma City Thunder',
      position: 'Guard',
      age: 26,
      sport: 'basketball',
      stats: {
        gamesPlayed: 75,
        averageRating: 8.8,
        points: 30.1,
        rebounds: 5.5,
        steals: 2.0,
        blocks: 0.9,
        fieldGoalPercentage: 53.5
      }
    },
    {
      id: '42',
      name: 'Anthony Davis',
      team: 'Los Angeles Lakers',
      position: 'Forward',
      age: 31,
      sport: 'basketball',
      stats: {
        gamesPlayed: 76,
        averageRating: 8.7,
        points: 24.7,
        rebounds: 12.6,
        steals: 1.2,
        blocks: 2.3,
        fieldGoalPercentage: 55.6
      }
    },
    {
      id: '43',
      name: 'Damian Lillard',
      team: 'Milwaukee Bucks',
      position: 'Guard',
      age: 33,
      sport: 'basketball',
      stats: {
        gamesPlayed: 73,
        averageRating: 8.6,
        points: 24.3,
        rebounds: 4.4,
        steals: 1.0,
        blocks: 0.3,
        threePointPercentage: 35.4
      }
    },
    {
      id: '44',
      name: 'Kevin Durant',
      team: 'Phoenix Suns',
      position: 'Forward',
      age: 35,
      sport: 'basketball',
      stats: {
        gamesPlayed: 75,
        averageRating: 9.0,
        points: 27.1,
        rebounds: 6.6,
        steals: 0.9,
        blocks: 1.2,
        fieldGoalPercentage: 52.3
      }
    },
    {
      id: '45',
      name: 'Kawhi Leonard',
      team: 'LA Clippers',
      position: 'Forward',
      age: 33,
      sport: 'basketball',
      stats: {
        gamesPlayed: 68,
        averageRating: 8.8,
        points: 23.7,
        rebounds: 6.1,
        steals: 1.6,
        blocks: 0.9,
        fieldGoalPercentage: 52.5
      }
    }
  ];

  switch (sport) {
    case 'cricket':
      return cricketPlayers;
    case 'football':
      return footballPlayers;
    case 'basketball':
      return basketballPlayers;
    default:
      return [];
  }
};

export const generateMockTeams = (sport: Sport): Team[] => {
  const players = generateMockPlayers(sport);
  
  if (sport === 'cricket') {
    return [
      {
        id: 't1',
        name: 'India',
        sport: 'cricket',
        players: players.filter(p => p.team === 'India'),
        stats: {
          wins: 85,
          losses: 32,
          winPercentage: 72.6,
          averageScore: 285,
          averageConceded: 245,
          totalRuns: 25400,
          totalWickets: 420
        }
      },
      {
        id: 't2',
        name: 'Pakistan',
        sport: 'cricket',
        players: players.filter(p => p.team === 'Pakistan'),
        stats: {
          wins: 68,
          losses: 45,
          winPercentage: 60.2,
          averageScore: 265,
          averageConceded: 255,
          totalRuns: 22100,
          totalWickets: 385
        }
      },
      {
        id: 't3',
        name: 'Australia',
        sport: 'cricket',
        players: players.filter(p => p.team === 'Australia'),
        stats: {
          wins: 78,
          losses: 38,
          winPercentage: 67.2,
          averageScore: 275,
          averageConceded: 250,
          totalRuns: 24200,
          totalWickets: 405
        }
      },
      {
        id: 't4',
        name: 'England',
        sport: 'cricket',
        players: players.filter(p => p.team === 'England'),
        stats: {
          wins: 72,
          losses: 42,
          winPercentage: 63.2,
          averageScore: 268,
          averageConceded: 258,
          totalRuns: 23500,
          totalWickets: 395
        }
      },
      {
        id: 't5',
        name: 'New Zealand',
        sport: 'cricket',
        players: players.filter(p => p.team === 'New Zealand'),
        stats: {
          wins: 58,
          losses: 48,
          winPercentage: 54.7,
          averageScore: 252,
          averageConceded: 265,
          totalRuns: 18500,
          totalWickets: 325
        }
      },
      {
        id: 't6',
        name: 'West Indies',
        sport: 'cricket',
        players: players.filter(p => p.team === 'West Indies'),
        stats: {
          wins: 45,
          losses: 62,
          winPercentage: 42.1,
          averageScore: 235,
          averageConceded: 275,
          totalRuns: 16200,
          totalWickets: 285
        }
      }
    ];
  }

  if (sport === 'football') {
    return [
      {
        id: 't7',
        name: 'Manchester City',
        sport: 'football',
        players: players.filter(p => p.team === 'Manchester City'),
        stats: {
          wins: 28,
          losses: 4,
          winPercentage: 87.5,
          averageScore: 2.8,
          averageConceded: 0.9,
          totalGoals: 89,
          totalAssists: 65
        }
      },
      {
        id: 't8',
        name: 'Real Madrid',
        sport: 'football',
        players: players.filter(p => p.team === 'Real Madrid'),
        stats: {
          wins: 26,
          losses: 6,
          winPercentage: 81.3,
          averageScore: 2.5,
          averageConceded: 1.1,
          totalGoals: 78,
          totalAssists: 58
        }
      },
      {
        id: 't9',
        name: 'Liverpool',
        sport: 'football',
        players: players.filter(p => p.team === 'Liverpool'),
        stats: {
          wins: 24,
          losses: 8,
          winPercentage: 75.0,
          averageScore: 2.3,
          averageConceded: 1.2,
          totalGoals: 72,
          totalAssists: 54
        }
      },
      {
        id: 't10',
        name: 'Barcelona',
        sport: 'football',
        players: players.filter(p => p.team === 'Barcelona'),
        stats: {
          wins: 25,
          losses: 7,
          winPercentage: 78.1,
          averageScore: 2.4,
          averageConceded: 1.0,
          totalGoals: 76,
          totalAssists: 62
        }
      },
      {
        id: 't11',
        name: 'Inter Miami',
        sport: 'football',
        players: players.filter(p => p.team === 'Inter Miami'),
        stats: {
          wins: 18,
          losses: 14,
          winPercentage: 56.3,
          averageScore: 1.8,
          averageConceded: 1.5,
          totalGoals: 58,
          totalAssists: 42
        }
      },
      {
        id: 't12',
        name: 'Al Hilal',
        sport: 'football',
        players: players.filter(p => p.team === 'Al Hilal'),
        stats: {
          wins: 22,
          losses: 6,
          winPercentage: 78.6,
          averageScore: 2.1,
          averageConceded: 0.8,
          totalGoals: 59,
          totalAssists: 38
        }
      },
      {
        id: 't13',
        name: 'Al Nassr',
        sport: 'football',
        players: players.filter(p => p.team === 'Al Nassr'),
        stats: {
          wins: 24,
          losses: 8,
          winPercentage: 75.0,
          averageScore: 2.3,
          averageConceded: 1.1,
          totalGoals: 74,
          totalAssists: 45
        }
      }
    ];
  }

  if (sport === 'basketball') {
    return [
      {
        id: 't14',
        name: 'Los Angeles Lakers',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Los Angeles Lakers'),
        stats: {
          wins: 47,
          losses: 35,
          winPercentage: 57.3,
          averageScore: 115.2,
          averageConceded: 112.8,
          totalPoints: 9446,
          totalRebounds: 3654
        }
      },
      {
        id: 't15',
        name: 'Boston Celtics',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Boston Celtics'),
        stats: {
          wins: 64,
          losses: 18,
          winPercentage: 78.0,
          averageScore: 120.6,
          averageConceded: 109.2,
          totalPoints: 9889,
          totalRebounds: 3842
        }
      },
      {
        id: 't16',
        name: 'Denver Nuggets',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Denver Nuggets'),
        stats: {
          wins: 57,
          losses: 25,
          winPercentage: 69.5,
          averageScore: 114.9,
          averageConceded: 110.1,
          totalPoints: 9422,
          totalRebounds: 3756
        }
      },
      {
        id: 't17',
        name: 'Milwaukee Bucks',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Milwaukee Bucks'),
        stats: {
          wins: 49,
          losses: 33,
          winPercentage: 59.8,
          averageScore: 113.4,
          averageConceded: 111.8,
          totalPoints: 9299,
          totalRebounds: 3689
        }
      },
      {
        id: 't18',
        name: 'Golden State Warriors',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Golden State Warriors'),
        stats: {
          wins: 46,
          losses: 36,
          winPercentage: 56.1,
          averageScore: 117.8,
          averageConceded: 115.2,
          totalPoints: 9662,
          totalRebounds: 3598
        }
      },
      {
        id: 't19',
        name: 'Dallas Mavericks',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Dallas Mavericks'),
        stats: {
          wins: 50,
          losses: 32,
          winPercentage: 61.0,
          averageScore: 117.9,
          averageConceded: 115.6,
          totalPoints: 9669,
          totalRebounds: 3612
        }
      },
      {
        id: 't20',
        name: 'Phoenix Suns',
        sport: 'basketball',
        players: players.filter(p => p.team === 'Phoenix Suns'),
        stats: {
          wins: 49,
          losses: 33,
          winPercentage: 59.8,
          averageScore: 114.6,
          averageConceded: 113.2,
          totalPoints: 9397,
          totalRebounds: 3542
        }
      },
      {
        id: 't21',
        name: 'LA Clippers',
        sport: 'basketball',
        players: players.filter(p => p.team === 'LA Clippers'),
        stats: {
          wins: 51,
          losses: 31,
          winPercentage: 62.2,
          averageScore: 115.8,
          averageConceded: 112.4,
          totalPoints: 9496,
          totalRebounds: 3687
        }
      }
    ];
  }

  return [];
};

export const generatePerformanceTrends = () => {
  const dates = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  
  return dates.map(date => ({
    date,
    value: 70 + Math.random() * 30,
    label: 'Performance Rating'
  }));
};