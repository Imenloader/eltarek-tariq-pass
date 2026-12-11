import React from 'react';

export type TourPrimaryTab = 'demo' | 'maps' | 'aua_b2b' | 'aftersales_crm' | 'nexus' | 'strategy';
export type TourStrategySubTab = 'pitch_value' | 'matrix_15' | 'evidence_73';
export type TourNexusSubTab = 'command' | 'agents' | 'jackets_sla' | 'catalog_cms';

export interface ShowcaseUiSnapshot {
  activeTab: TourPrimaryTab;
  managementMode: boolean;
  strategySubTab: TourStrategySubTab;
  demoStep: 1 | 2 | 3;
  demoComparatorOpen: boolean;
}

export interface ShowcaseStepTarget {
  tab: TourPrimaryTab;
  requiresManagementMode?: boolean;
  strategySubTab?: TourStrategySubTab;
  nexusSubTab?: TourNexusSubTab;
  demoStep?: 1 | 2 | 3;
  demoComparatorOpen?: boolean;
  tourId: string;
}

export interface ShowcaseStep {
  id: string;
  order: number;
  target: ShowcaseStepTarget;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  narrationAr: string;
  narrationEn: string;
  audioUrlAr?: string;
  audioUrlEn?: string;
}

export type VoiceProviderType = 'web-speech' | 'audio-file' | 'external-tts';
export type VoicePlaybackStatus = 'idle' | 'speaking' | 'paused' | 'ended' | 'error';

export interface VoiceEngineConfig {
  provider: VoiceProviderType;
  rateAr: number;
  rateEn: number;
  pitch: number;
  externalTts?: {
    endpointUrl: string;
    apiKeyHeader?: string;
    voiceIdAr?: string;
    voiceIdEn?: string;
  };
}

export interface ShowcaseProviderProps {
  lang: 'ar' | 'en';
  themeMode: 'dark' | 'light';
  getUiSnapshot: () => ShowcaseUiSnapshot;
  applyTarget: (target: ShowcaseStepTarget) => void;
  restoreSnapshot: (snapshot: ShowcaseUiSnapshot) => void;
  children: React.ReactNode;
}
