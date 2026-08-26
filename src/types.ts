export type PageId = 
  | 'page1_landing'
  | 'page2_rejection'
  | 'page3_gifts_hub'
  | 'page4_gift1_intro'
  | 'page5_best_sister_award'
  | 'page6_memories'
  | 'page7_you_are_my'
  | 'page8_final_letter';

export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  rotation: number;
  tag?: string;
}

export interface AppConfig {
  sisterName: string;
  recipientTitle: string; // e.g. "Didii" or "Sis"
  giverName: string;
  soundEnabled: boolean;
}
