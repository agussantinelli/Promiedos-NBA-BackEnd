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

export type StoryCategory =
  | 'FUSION_ABA'
  | 'RIVALIDADES_Y_DINASTIAS'
  | 'TRASPASOS_Y_VETOS'
  | 'IMPACTO_CULTURAL_Y_JUSTICIA'
  | 'REGLAS_E_HITOS'
  | 'SELECCIONES_Y_JJOO'
  | 'HAZANAS_Y_CURIOSIDADES';

export interface HistoricalStorySeed {
  slug: string;
  title: string;
  category: StoryCategory;
  era: string;
  league: PlayerEra;
  year: number | null;
  summary: string;
  bodyMarkdown: string;
  relatedTeamAbbrs: string[];
  relatedPlayerNames?: string[];
  featured: boolean;
}

export interface FranchiseRelocationSeed {
  teamAbbr: string;
  orderIndex: number;
  startYear: number;
  endYear: number | null;
  city: string;
  teamName: string;
  leagueAtTime: OriginLeague;
  arenaName: string | null;
  notes: string | null;
}

export interface FranchiseLogoEraSeed {
  teamAbbr: string;
  startYear: number;
  endYear: number | null;
  eraLabel: string;
  logoUrl: string;
  description: string;
}

export interface RetiredJerseySeed {
  teamAbbr: string;
  jerseyNumber: string;
  honoreeName: string;
  playerKey: string | null;
  retiredYear: number | null;
  role: 'PLAYER' | 'COACH' | 'EXECUTIVE' | 'BROADCASTER' | 'LEAGUE_WIDE';
  notes: string | null;
}

export interface FranchiseRivalrySeed {
  slug: string;
  teamAAbbr: string;
  teamBAbbr: string;
  title: string;
  eraPeak: string;
  playoffSeriesCount: number;
  summary: string;
  signatureMoment: string;
}

export interface ChampionshipRotationSeed {
  league: ChampionshipLeague;
  year: number;
  sixthManName: string;
  sixthManKey: string | null;
  sixthManNotes: string;
  finalsMvpStats: string | null;
  historicLineup?: Array<{
    position: LineupPosition;
    playerName: string;
    playerKey: string | null;
    isFinalsMvp?: boolean;
  }>;
}
