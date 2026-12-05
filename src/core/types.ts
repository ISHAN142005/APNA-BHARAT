export type SceneId =
  | 'boot'
  | 'tricolor'
  | 'india'
  | 'chakra'
  | 'leadership'
  | 'bjp'
  | 'finale';

export type ViewportMode = 'desktop' | 'reel';

export interface SceneDefinition {
  index: number;
  id: SceneId;
  code: string;
  title: string;
  subtitle: string;
  start: number;
  end: number;
  duration: number;
  accentColor: string;
}

export interface TimelineSnapshot {
  time: number;
  duration: number;
  progress: number;
  sceneIndex: number;
  sceneId: SceneId;
  sceneProgress: number;
  nextSceneIndex: number;
  transitionBlend: number;
  isPlaying: boolean;
  isFinished: boolean;
  reducedMotion: boolean;
  mode: ViewportMode;
  cleanRecordMode: boolean;
}

export const SCENES: readonly SceneDefinition[] = [
  {
    index: 0,
    id: 'boot',
    code: '01',
    title: 'SYSTEM BOOT',
    subtitle: 'Initializing National Identity',
    start: 0.0,
    end: 6.5,
    duration: 6.5,
    accentColor: '#38BDF8',
  },
  {
    index: 1,
    id: 'tricolor',
    code: '02',
    title: 'THE TRICOLOR AWAKENS',
    subtitle: 'Saffron • White • Green',
    start: 6.5,
    end: 13.0,
    duration: 6.5,
    accentColor: '#FF9933',
  },
  {
    index: 2,
    id: 'india',
    code: '03',
    title: 'THE INDIA REVEAL',
    subtitle: 'Digital Hologram Network',
    start: 13.0,
    end: 20.5,
    duration: 7.5,
    accentColor: '#22D3EE',
  },
  {
    index: 3,
    id: 'chakra',
    code: '04',
    title: 'ASHOKA CHAKRA',
    subtitle: '24 Spokes of Eternal Progress',
    start: 20.5,
    end: 27.0,
    duration: 6.5,
    accentColor: '#3B82F6',
  },
  {
    index: 4,
    id: 'leadership',
    code: '05',
    title: 'LEADERSHIP REVEAL',
    subtitle: 'Narendra Modi • Prime Minister of India',
    start: 27.0,
    end: 34.0,
    duration: 7.0,
    accentColor: '#F59E0B',
  },
  {
    index: 5,
    id: 'bjp',
    code: '06',
    title: 'BJP IDENTITY',
    subtitle: 'Bharatiya Janata Party',
    start: 34.0,
    end: 40.5,
    duration: 6.5,
    accentColor: '#FF6B00',
  },
  {
    index: 6,
    id: 'finale',
    code: '07',
    title: 'GRAND FINALE',
    subtitle: 'Apna Bharat. Apni Pehchaan.',
    start: 40.5,
    end: 49.0,
    duration: 8.5,
    accentColor: '#FF9933',
  },
] as const;

export const TOTAL_DURATION = SCENES[SCENES.length - 1].end;
