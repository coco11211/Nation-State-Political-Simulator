// Core Types for Nation-State Political Simulator

export type IdeologyType =
  | 'far-left'
  | 'left'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'right'
  | 'far-right';

export type GovernmentType =
  | 'democracy'
  | 'autocracy'
  | 'monarchy'
  | 'military-junta'
  | 'theocracy'
  | 'one-party-state';

export type EconomicSystem =
  | 'free-market'
  | 'mixed-economy'
  | 'planned-economy'
  | 'social-market';

export interface PoliticalParty {
  id: string;
  name: string;
  ideology: IdeologyType;
  popularity: number; // 0-100
  inPower: boolean;
  color: string;
  corruptionLevel: number; // 0-100
  policies: string[];
}

export interface PublicOpinion {
  economicSatisfaction: number; // 0-100
  politicalSatisfaction: number; // 0-100
  securitySatisfaction: number; // 0-100
  governmentApproval: number; // 0-100
  ideologyShift: IdeologyType;
}

export interface Nation {
  id: string;
  name: string;
  flag: string;
  capital: string;
  population: number;
  gdp: number;
  gdpPerCapita: number;

  // Political
  governmentType: GovernmentType;
  ruler: string;
  rulingParty: string | null;
  parties: PoliticalParty[];
  publicOpinion: PublicOpinion;
  stability: number; // 0-100
  corruption: number; // 0-100
  freedomIndex: number; // 0-100
  democraticIndex: number; // 0-100

  // Economic
  economicSystem: EconomicSystem;
  unemployment: number; // percentage
  inflation: number; // percentage
  currency: string;
  exchangeRate: number; // vs USD
  treasuryBalance: number;

  // Trade
  tradeBalance: number;
  exports: Record<string, number>; // good -> amount
  imports: Record<string, number>; // good -> amount
  tariffs: Record<string, number>; // country -> tariff %
  tradeAgreements: string[]; // country IDs

  // Resources
  resources: Record<string, number>; // resource -> quantity
  production: Record<string, number>; // good -> production rate

  // Events
  recentEvents: GameEvent[];
  nextElectionDate: Date | null;

  // Risk factors
  coupRisk: number; // 0-100
  unrestLevel: number; // 0-100
  revolutionRisk: number; // 0-100
}

export interface TradeGood {
  id: string;
  name: string;
  category: 'raw-material' | 'manufactured' | 'luxury' | 'food' | 'energy';
  basePrice: number;
  volatility: number;
}

export interface TradeRoute {
  id: string;
  exporterNation: string;
  importerNation: string;
  good: string;
  quantity: number;
  pricePerUnit: number;
  tariffRate: number;
}

export interface GameEvent {
  id: string;
  nationId: string;
  type: 'election' | 'coup' | 'protest' | 'trade' | 'economic' | 'political' | 'scandal';
  title: string;
  description: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  effects: {
    stability?: number;
    publicOpinion?: Partial<PublicOpinion>;
    economy?: {
      gdp?: number;
      inflation?: number;
      unemployment?: number;
    };
  };
}

export interface Election {
  nationId: string;
  date: Date;
  type: 'presidential' | 'parliamentary' | 'referendum';
  turnout: number;
  results: Record<string, number>; // partyId -> vote percentage
  winner: string;
}

export interface Coup {
  nationId: string;
  date: Date;
  instigator: string; // party or military
  success: boolean;
  casualties: number;
  newGovernment?: GovernmentType;
}

export interface GameState {
  currentDate: Date;
  gameSpeed: number; // days per second
  isPaused: boolean;
  nations: Record<string, Nation>;
  tradeGoods: Record<string, TradeGood>;
  tradeRoutes: TradeRoute[];
  globalEvents: GameEvent[];
  worldBank: {
    interestRate: number;
    globalInflation: number;
  };
}

export interface SimulationSettings {
  startDate: Date;
  difficulty: 'easy' | 'medium' | 'hard';
  eventFrequency: number;
  economicVolatility: number;
  politicalStability: number;
}
