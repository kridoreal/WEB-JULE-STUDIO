import { Bot, Gamepad2, Gift, Radio, Shield, Trophy, Volume2, MonitorUp } from 'lucide-react'

export const featureStyles = [
  { icon: Radio, accent: 'cyan' },
  { icon: Gamepad2, accent: 'violet' },
  { icon: Volume2, accent: 'blue' },
  { icon: Gift, accent: 'pink' },
  { icon: MonitorUp, accent: 'cyan' },
  { icon: Bot, accent: 'violet' },
  { icon: Shield, accent: 'blue' },
  { icon: Trophy, accent: 'pink' },
] as const

export const gameArt = [
  { code: 'maze-runner' },
  { code: 'survival' },
  { code: 'battle-arena' },
  { code: 'word-grid' },
] as const
