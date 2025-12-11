export interface FinancialMetric {
  name: string;
  value: number;
  fullMark: number;
}

export interface SimulationDataPoint {
  year: string;
  survivalRate: number;
  fundValue: number;
}

export interface IntakeData {
  fullName: string;
  email: string;
  role: UserRole;
  intention: string;
  notes: string;
}

export enum UserRole {
  ARTIST = 'Artist',
  INVESTOR = 'Investor',
  COMMUNITY = 'Community Member',
  DEVELOPER = 'Developer',
  UNSPECIFIED = 'Unspecified'
}

export interface SmartAnalysisResult {
  suggestedRole: UserRole;
  summary: string;
  riskAssessment: string;
  extractedEntities: string[];
}
