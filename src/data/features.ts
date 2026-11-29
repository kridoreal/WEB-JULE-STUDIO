import { Bot, Gamepad2, Gift, Radio, Shield, Trophy, Volume2, MonitorUp } from 'lucide-react'

export const features = [
  { icon: Radio, title: 'Unified Live Chat', label: 'TIKTOK + YOUTUBE', description: 'Penyatuan chat dan event live dengan normalisasi data serta aliran SSE untuk pemantauan dashboard.', accent: 'cyan' },
  { icon: Gamepad2, title: 'Live Game Center', label: 'REAL-TIME GAMES', description: 'Labirin, Siapa, Warzone, JULE TTS, dan kontrol sesi game langsung dari pusat kendali.', accent: 'violet' },
  { icon: Volume2, title: 'AI & TTS', label: 'RESPONS & SUARA', description: 'Respons AI terkelola, generator kata JULE TTS, voice Gemini, Windows SAPI, dan antrean audio.', accent: 'blue' },
  { icon: Gift, title: 'Gift & Points', label: 'COMMUNITY ECONOMY', description: 'Pemrosesan gift, poin viewer, riwayat transaksi, dan leaderboard komunitas.', accent: 'pink' },
  { icon: MonitorUp, title: 'OBS Overlay Studio', label: 'UNIFIED OVERLAY', description: 'Browser Source terpadu untuk HUD, chat, game, Media Share, Interaction War, dan Throwables.', accent: 'cyan' },
  { icon: Bot, title: 'Chat Automation', label: 'COMMAND ENGINE', description: 'Routing command, cooldown, guard, respons otomatis, voting, story, dan kontrol bot.', accent: 'violet' },
  { icon: Shield, title: 'Licensing & Config', label: 'SECURE CONTROL', description: 'Lisensi Ed25519, konfigurasi server-side, konfigurasi per instalasi, dan profil aplikasi.', accent: 'blue' },
  { icon: Trophy, title: 'Leaderboard', label: 'COMMUNITY RANK', description: 'Peringkat komunitas, riwayat poin, event hadiah, dan ringkasan performa live.', accent: 'pink' },
] as const

export const games = [
  { title: 'LABIRIN', code: 'maze-runner', description: 'Balapan labirin multiplayer. Penonton bergabung lewat chat dan bergerak menuju keluar.', stat: 'Multiplayer' },
  { title: 'SIAPA', code: 'survival', description: 'Game survival berputaran dengan eliminasi dan tantangan final yang cepat.', stat: 'Eliminasi' },
  { title: 'WARZONE', code: 'battle-arena', description: 'Pertempuran karakter dan event fase untuk menentukan survivor terakhir.', stat: 'Battle Arena' },
  { title: 'JULE TTS', code: 'word-grid', description: 'Teka-teki kata lintas tema dengan huruf bersama, voting tema, hadiah, dan AI.', stat: 'AI Puzzle' },
]
