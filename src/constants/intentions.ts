import type { ComponentType, CSSProperties } from 'react';
import {
  Compass,
  Sparkles,
  ScanEye,
  MapPinPlus,
  CircleOff,
  Globe,
  ShieldAlert,
  GitBranch,
  RefreshCcwDot,
} from 'lucide-react';
import type { IntentionType } from '../services/quantumService';

export type IntentionMeta = {
  id: IntentionType;
  name: string;
  Icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  color: string;
  description: string;
};

export const INTENTIONS: IntentionMeta[] = [
  {
    id: 'explore',
    name: 'Explore the Unknown',
    Icon: Compass,
    color: '#6366f1',
    description: 'Represents venturing into uncharted territory, outside probability tunnels.',
  },
  {
    id: 'routine',
    name: 'Break the Routine',
    Icon: RefreshCcwDot,
    color: '#f97316',
    description: 'Symbolizes disruption of the deterministic flow and introducing change.',
  },
  {
    id: 'synchronicity',
    name: 'Synchronicity',
    Icon: Sparkles,
    color: '#a855f7',
    description: 'Reflects the noosphere / Genesis Field concept, mind influencing randomness.',
  },
  {
    id: 'anomaly',
    name: 'The Anomaly',
    Icon: ScanEye,
    color: '#14b8a6',
    description: 'Focuses on heightened perception to notice coincidences and void-meme signals.',
  },
  {
    id: 'attractor',
    name: 'Attractor',
    Icon: MapPinPlus,
    color: '#8b5cf6',
    description: 'Points to dense clusters of random points, a magnetic spot of probability.',
  },
  {
    id: 'repeller',
    name: 'Repeller',
    Icon: CircleOff,
    color: '#ef4444',
    description: 'Represents areas avoided by randomness, the blind spots of the Genesis Field.',
  },
  {
    id: 'planeshifting',
    name: 'Planeshifting',
    Icon: Globe,
    color: '#22d3ee',
    description: 'Suggests moving between reality tunnels and parallel timelines.',
  },
  {
    id: 'trial',
    name: 'The Trial',
    Icon: ShieldAlert,
    color: '#f59e0b',
    description: 'Aligns with the Despair meme, confronting memetic danger and stasis field pressure.',
  },
  {
    id: 'quest',
    name: 'The Quest',
    Icon: GitBranch,
    color: '#84cc16',
    description: 'Represents a chain of points, creating an unusual route rather than a single destination.',
  },
];
