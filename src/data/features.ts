import { Bot, Gamepad2, Gift, Radio, Shield, Trophy, Volume2, MonitorUp } from 'lucide-react'

export const features = [
  { icon: Radio, title: 'Unified Live Chat', label: 'TIKTOK + YOUTUBE', description: 'Penyatuan chat, gift, follow, share, Super Chat, dan statistik platform dalam satu stream event real-time.', accent: 'cyan' },
  { icon: Gamepad2, title: 'Live Game Center', label: 'REAL-TIME GAMES', description: 'Labirin, Siapa, Warzone, TTS Crossword, Interaction War, quiz, dan voting dikendalikan dari dashboard.', accent: 'violet' },
  { icon: Volume2, title: 'AI, TTS & Caption', label: 'RESPONS & SUARA', description: 'Gemini AI, Gemini/Google TTS, Windows SAPI, antrean suara, serta caption mikrofon live melalui Deepgram.', accent: 'blue' },
  { icon: Gift, title: 'Gift, Points & Media', label: 'COMMUNITY ECONOMY', description: 'Poin, leaderboard, riwayat transaksi, Media Share, refund, pengembalian poin, dan gift komunitas.', accent: 'pink' },
  { icon: MonitorUp, title: 'OBS Overlay Studio', label: 'UNIFIED OVERLAY', description: 'Browser Source terpadu untuk HUD, chat, game, caption, leaderboard, Media Share, dan Throwables.', accent: 'cyan' },
  { icon: Bot, title: 'Chat Automation', label: 'COMMAND ENGINE', description: 'Routing command, cooldown, filter pesan duplikat, guard peran, respons otomatis, voting, dan story.', accent: 'violet' },
  { icon: Shield, title: 'Licensing & Config', label: 'SECURE CONTROL', description: 'Lisensi Ed25519 Trial, Standar, PRO, Tahunan, dan Lifetime dengan konfigurasi serta penyimpanan aman OS.', accent: 'blue' },
  { icon: Trophy, title: 'Leaderboard', label: 'COMMUNITY RANK', description: 'Peringkat komunitas, riwayat poin, event hadiah, dan ringkasan performa live.', accent: 'pink' },
] as const

export const games = [
  { title: 'LABIRIN', code: 'maze-runner', description: 'Balapan labirin multiplayer. Penonton bergabung lewat chat dan bergerak menuju keluar.', stat: 'Multiplayer' },
  { title: 'SIAPA', code: 'survival', description: 'Game survival berputaran dengan eliminasi dan tantangan final yang cepat.', stat: 'Eliminasi' },
  { title: 'WARZONE', code: 'battle-arena', description: 'Pertempuran karakter dan event fase untuk menentukan survivor terakhir.', stat: 'Battle Arena' },
  { title: 'TTS CROSSWORD', code: 'word-grid', description: 'Teka-teki lintas tema dengan voting, skor, ronde, AI word generation, dan hadiah.', stat: 'AI Puzzle' },
]
