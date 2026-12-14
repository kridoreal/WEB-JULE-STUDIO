import { Bot, Gamepad2, Gift, Radio, Shield, Trophy, Volume2, MonitorUp } from 'lucide-react'

export const features = [
  { icon: Radio, title: 'Satu Chat, Dua Platform', label: 'TIKTOK + YOUTUBE', description: 'Satukan pesan, gift, follow, share, dan Super Chat dalam satu aliran aktivitas yang mudah dipantau.', accent: 'cyan' },
  { icon: Gamepad2, title: 'Chat Jadi Arena Main', label: 'REAL-TIME GAMES', description: 'Ajak penonton masuk ke Labirin, Siapa, Warzone, TTS Crossword, Interaction War, quiz, dan voting.', accent: 'violet' },
  { icon: Volume2, title: 'AI Punya Suara', label: 'RESPONS & SUARA', description: 'Balas chat dengan Gemini, bacakan interaksi lewat TTS, dan tampilkan caption mikrofon dengan Deepgram.', accent: 'blue' },
  { icon: Gift, title: 'Setiap Aksi Berarti', label: 'POINTS & REWARDS', description: 'Ubah interaksi menjadi poin dan peringkat—lengkapi dengan gift serta Media Share yang punya antrean.', accent: 'pink' },
  { icon: MonitorUp, title: 'Panggung OBS-mu', label: 'UNIFIED OVERLAY', description: 'Tampilkan HUD, chat, game, caption, leaderboard, Media Share, dan Throwables lewat Browser Source.', accent: 'cyan' },
  { icon: Bot, title: 'Chat Bergerak Otomatis', label: 'COMMAND ENGINE', description: 'Atur command, cooldown, filter, voting, story, dan respons otomatis agar chat tetap seru dan terkendali.', accent: 'violet' },
  { icon: Shield, title: 'Kendali & Lisensi', label: 'SECURE CONTROL', description: 'Kelola konfigurasi dan lisensi bertanda tangan digital, dengan penyimpanan sensitif yang aman di perangkat.', accent: 'blue' },
  { icon: Trophy, title: 'Peringkat Komunitas', label: 'COMMUNITY RANK', description: 'Beri penonton alasan untuk kembali: lihat poin, riwayat, dan siapa yang memimpin leaderboard.', accent: 'pink' },
] as const

export const games = [
  { title: 'LABIRIN', code: 'maze-runner', description: 'Siapa paling cepat menemukan jalan keluar? Penonton bergabung dan mengarahkan pemain lewat chat.', stat: 'Balapan Multiplayer' },
  { title: 'SIAPA', code: 'survival', description: 'Bertahan di setiap ronde, hindari eliminasi, dan rebut kesempatan jadi yang terakhir bertahan.', stat: 'Survival' },
  { title: 'WARZONE', code: 'battle-arena', description: 'Masuk ke arena, ikuti fase pertarungan, dan lihat siapa yang mampu bertahan sampai akhir.', stat: 'Battle Arena' },
  { title: 'TTS CROSSWORD', code: 'word-grid', description: 'Pilih tema bersama, pecahkan teka-teki kata, kumpulkan skor, dan kejar hadiah di setiap ronde.', stat: 'Teka-teki AI' },
]
