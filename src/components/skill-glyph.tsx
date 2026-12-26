import type { ReactNode } from 'react';
import {
  ArrowLeftRight, Bot, ChartColumn, Cloud, CloudUpload, Database, FlaskConical, GitBranch, Mail,
  MonitorPlay, RefreshCw, Rocket, ShieldCheck, Sparkles, Terminal, Webhook, Workflow,
} from 'lucide-react';
import type { SkillGlyph } from '@/lib/skills-data';

const glyphs: Record<SkillGlyph, ReactNode> = {
  workflow: <Workflow />,
  refresh: <RefreshCw />,
  webhook: <Webhook />,
  shield: <ShieldCheck />,
  transactions: <ArrowLeftRight />,
  flask: <FlaskConical />,
  chart: <ChartColumn />,
  database: <Database />,
  pipeline: <GitBranch />,
  cloud: <Cloud />,
  'cloud-upload': <CloudUpload />,
  rocket: <Rocket />,
  terminal: <Terminal />,
  mail: <Mail />,
  bot: <Bot />,
  sparkles: <Sparkles />,
  'monitor-play': <MonitorPlay />,
};

/** Shared Lucide fallback mark for skills without a working brand icon. */
export function SkillGlyphIcon({ glyph }: { glyph: SkillGlyph }) {
  return glyphs[glyph] ?? null;
}
