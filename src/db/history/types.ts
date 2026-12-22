import type {
  AwardType,
  ChampionshipLeague,
  LineupPosition,
  OriginLeague,
  PlayerEra,
} from '../schema';

export interface HistoryPlayerSeed {
  key: string;
  firstName: string;
  lastName: string;
  teamAbbr: string | null;
  position: string | null;
  jerseyNumber: number | null;
  isActive: boolean;
  era: PlayerEra;
}

export interface HistoryAwardSeed {
  playerKey: string;
  teamAbbr: string | null;
  awardType: AwardType;
  awardYear: number;
  inductionYear?: number | null;
  notes?: string | null;
}

export interface HistoricalRecordSeed {
  playerKey: string | null;
  teamAbbr: string | null;
  category: string;
  title: string;
  description: string;
  recordValue: string | null;
  recordYear: number | null;
}

export interface ChampionshipLineupSeed {
  playerKey: string;
  position: LineupPosition;
  isFinalsMvp?: boolean;
}

export interface ChampionshipSeed {
  league: ChampionshipLeague;
  year: number;
  franchiseAbbr: string | null;
  teamNameAtTime: string;
  runnerUpFranchiseAbbr: string | null;
  runnerUpName: string;
  seriesScore: string;
  coachName: string | null;
  finalsMvpKey: string | null;
  lineup: ChampionshipLineupSeed[];
}

export interface TeamHofSeed {
  teamAbbr: string;
  playerKey: string;
  inductionYear: number;
  roleSummary: string;
}

export interface DailyFactSeed {
  month: number;
  day: number;
  year: number | null;
  league: PlayerEra;
  title: string;
  description: string;
  teamAbbr: string | null;
  playerKey: string | null;
}

export interface TeamHistoryProfileSeed {
  teamAbbr: string;
  foundedYear: number;
  originLeague: OriginLeague;
  previousNames: string[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  rivals: string[];
  motto: string;
  historySummary: string;
  idiosyncrasy: string;
}
