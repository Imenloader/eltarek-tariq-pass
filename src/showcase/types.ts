import React from 'react';

export type TourPrimaryTab = 'demo' | 'maps' | 'aua_b2b' | 'aftersales_crm' | 'nexus' | 'strategy';
export type TourStrategySubTab = 'pitch_value' | 'matrix_15' | 'evidence_73';
export type TourNexusSubTab = 'command' | 'agents' | 'jackets_sla' | 'catalog_cms';
export type ShowcaseDemoMode = 'auto' | 'presenter';

export interface ShowcaseUiSnapshot {
  activeTab: TourPrimaryTab;
  managementMode: boolean;
  strategySubTab: TourStrategySubTab;
  demoStep: 1 | 2 | 3;
  demoComparatorOpen: boolean;
  demoBrandFilter?: string;
  demoSelectedVehicleId?: string;
}

export interface ShowcaseStepTarget {
  tab: TourPrimaryTab;
  requiresManagementMode?: boolean;
  strategySubTab?: TourStrategySubTab;
  nexusSubTab?: TourNexusSubTab;
  demoStep?: 1 | 2 | 3;
  demoComparatorOpen?: boolean;
  demoBrandFilter?: string;
  demoSelectedVehicleId?: string;
  tourId: string;
}

export interface ShowcaseInteraction {
  clickTourId: string;
  calloutAr: string;
  calloutEn: string;
  /** 'click': performs real DOM click; 'focus': glides cursor onto target/result without clicking. */
  pointerMode?: 'click' | 'focus';
  /** 'before-narration': glide -> click -> settle -> highlight result -> narrate
   *  'after-narration': highlight button + glide -> narrate prompt -> click -> settle -> advance */
  timing: 'before-narration' | 'after-narration';
  /** Element to highlight after click completes (defaults to target.tourId) */
  resultTourId?: string;
  glideMs?: number;
  settleMs?: number;
}

export interface ShowcaseStep {
  id: string;
  order: number;
  chapter: 1 | 2 | 3 | 4 | 5;
  chapterTitleAr: string;
  chapterTitleEn: string;
  estimatedSeconds: number;
  /** Exact measured audio duration in seconds from generated neural MP3s. */
  durationArSec?: number;
  durationEnSec?: number;
  target: ShowcaseStepTarget;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  narrationAr: string;
  /** Full Arabic Tashkeel vocalization used by TTS synthesis for 100% accurate pronunciation. */
  spokenAr?: string;
  narrationEn: string;
  interaction?: ShowcaseInteraction;
  audioUrlAr?: string;
  audioUrlEn?: string;
}

export interface ShowcaseChapterSummary {
  chapter: 1 | 2 | 3 | 4 | 5;
  titleAr: string;
  titleEn: string;
  objectiveAr: string;
  objectiveEn: string;
  firstStepIndex: number;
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
