
export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
}

export enum AppView {
  CONVERTER = 'converter',
  NOTES = 'notes'
}

export interface ExchangeRate {
  sarToUsd: number;
  usdToSar: number;
  lastUpdated: string;
}
