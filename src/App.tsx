import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Gamepad2, Menu, X, Radio, Sparkles, Layers3, ShieldCheck, Download, CircleDot, Trophy, MonitorUp } from 'lucide-react'
import { FaDiscord, FaGithub, FaTiktok, FaYoutube } from 'react-icons/fa6'
import DashboardPreview from './components/DashboardPreview'
import { features, games } from './data/features'

const JuleScene = lazy(() => import('./components/JuleScene'))

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const navItems = [
  ['Tentang', 'tentang'],
  ['Fitur', 'fitur'],
  ['Ekosistem', 'ekosistem'],
  ['Demo', 'demo'],
  ['Teknologi', 'teknologi'],
  ['Rilis', 'download'],
] as const

type DownloadCountState =
  | { status: 'loading' }
  | { status: 'loaded'; count: number }
  | { status: 'error' }

function getDownloadCount(payload: unknown): number {
  if (typeof payload !== 'object' || payload === null || !('assets' in payload) || !Array.isArray(payload.assets)) {
    throw new Error('GitHub release response did not contain an asset list.')
  }

  const assets: unknown[] = payload.assets
  const asset = assets.find((item: unknown) => (
    typeof item === 'object' &&
    item !== null &&
    'name' in item &&
    item.name === 'JULE-STUDIO-Portable-3.2.1.exe'
  ))

  if (
    typeof asset !== 'object' ||
    asset === null ||
    !('download_count' in asset) ||
    typeof asset.download_count !== 'number' ||
    !Number.isSafeInteger(asset.download_count) ||
    asset.download_count < 0
  ) {
    throw new Error('GitHub release response did not contain a valid download count.')
  }

  return asset.download_count
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`logo ${compact ? 'logo-compact' : ''}`} href="#beranda" aria-label="JULE STUDIO">
      <img src="/assets/jule-icon.png" alt="" />
      <span>JULE <b>STUDIO</b></span>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [demo, setDemo] = useState('chat')
  const [webglAvailable, setWebglAvailable] = useState(true)
  const [downloadCount, setDownloadCount] = useState<DownloadCountState>({ status: 'loading' })

  useEffect(() => {
    const canvas = document.createElement('canvas')
    setWebglAvailable(Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')))
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const loadDownloadCount = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/repos/kridoreal/JULE_STUDIO_RELEASES/releases/tags/v3.2.1',
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        )

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}.`)
        }

        const payload: unknown = await response.json()
        setDownloadCount({ status: 'loaded', count: getDownloadCount(payload) })
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Unable to load JULE STUDIO download count.', error)
        setDownloadCount({ status: 'error' })
      }
    }

    void loadDownloadCount()
    return () => controller.abort()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main>
      <header className="nav">
        <Logo />
        <nav aria-label="Navigasi utama" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => scrollTo('download')}>Coba JULE STUDIO <ArrowRight size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Buka menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="beranda">
        <div className="grid-bg" />
        <div className="hero-glow one" /><div className="hero-glow two" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><span /> ECOSYSTEM 3.2.1 <b>STAGING</b></div>
          <h1>Bukan sekadar live.<br /><em>Ajak mereka bermain.</em></h1>
          <p>Satu chat bisa memicu game, mengumpulkan poin, menyalakan efek, atau dibacakan dengan suara. Satukan TikTok LIVE dan YouTube LIVE—lalu biarkan penonton ikut membentuk jalannya siaran.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => scrollTo('fitur')}>Lihat yang Bisa Dilakukan <ArrowRight size={17} /></button>
            <button className="button secondary" onClick={() => scrollTo('demo')}>Intip Demo</button>
          </div>
          <div className="hero-proof">
            <div><b>2</b><span>Platform live</span></div>
            <div><b>6+</b><span>Mode overlay</span></div>
            <div><b>6</b><span>Game interaktif</span></div>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.15 }}>
          {webglAvailable ? (
            <Suspense fallback={<div className="scene-fallback"><Sparkles /></div>}>
              <JuleScene />
            </Suspense>
          ) : (
            <div className="scene-fallback"><div className="fallback-orb" /><Sparkles /></div>
          )}
          <div className="floating-card card-a"><Radio size={16} /><span><small>LIVE CHAT</small><b>Connected</b></span></div>
          <div className="floating-card card-b"><Trophy size={16} /><span><small>POINTS</small><b>+250</b></span></div>
          <div className="floating-card card-c"><CircleDot size={16} /><span><small>SYSTEM</small><b>Operational</b></span></div>
        </motion.div>
        <button className="scroll-cue" onClick={() => scrollTo('tentang')} aria-label="Geser ke bagian tentang"><ChevronDown /></button>
      </section>

      <section className="section about" id="tentang">
        <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
          <div className="section-kicker">01 / TENTANG PRODUK</div>
          <h2>Chat masuk.<br /><em>Pertunjukan dimulai.</em></h2>
          <p>JULE STUDIO menyatukan TikTok LIVE dan YouTube LIVE dalam satu pusat kendali. Pantau percakapan, kelola bot, dan kirim aktivitas penonton ke game serta overlay OBS tanpa kehilangan kendali atas siaran.</p>
          <p>Dari satu pesan, penonton bisa bergabung ke game, naik peringkat, mengirim media, memicu Throwables, ikut voting, atau mendengar respons AI lewat TTS. Chat bukan lagi sekadar obrolan—ia jadi bagian dari pertunjukan.</p>
          <div className="about-points">
            <div><ShieldCheck /><span><b>Kendali tetap di tanganmu</b><small>Dashboard terpisah dari tampilan OBS</small></span></div>
            <div><Layers3 /><span><b>Semua saling terhubung</b><small>Chat, game, poin, suara, dan overlay</small></span></div>
          </div>
        </motion.div>
        <motion.div className="about-visual" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <DashboardPreview />
        </motion.div>
      </section>

      <section className="section features" id="fitur">
        <div className="section-heading">
          <div><div className="section-kicker">02 / FITUR UTAMA</div><h2>Bagaimana jika chat<br />bisa <em>mengubah jalannya live?</em></h2></div>
          <p>Kenali alat yang mengubah pesan penonton menjadi aksi—dari game dan poin, sampai suara serta efek di layar.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.article className={`feature-card accent-${feature.accent}`} key={feature.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ delay: i * 0.05 }}>
                <div className="feature-icon"><Icon /></div>
                <small>{feature.label}</small>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <button onClick={() => scrollTo('demo')} aria-label={`Lihat demo ${feature.title}`}>LIHAT MODUL <ArrowRight size={14} /></button>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="section ecosystem" id="ekosistem">
        <div className="ecosystem-head">
          <div className="section-kicker">03 / EKOSISTEM LIVE</div>
          <h2>Dua platform. Satu chat.<br /><em>Semua ikut bermain.</em></h2>
        </div>
        <div className="flow">
          <article className="platform-node tiktok"><div className="node-logo">♪</div><small>TIKTOK LIVE</small><b>Chat · Gift · Event</b></article>
          <div className="flow-line"><span /><span /><span /></div>
          <article className="core-node"><img src="/assets/jule-icon.png" alt="" /><small>JULE ENGINE</small><b>Normalize & Route</b></article>
          <div className="flow-line reverse"><span /><span /><span /></div>
          <article className="platform-node youtube"><div className="node-logo">▶</div><small>YOUTUBE LIVE</small><b>Chat · Super Chat · Stats</b></article>
        </div>
        <div className="ecosystem-output">
          {['Unified Chat', 'Games & Effects', 'Points & AI', 'TTS & Caption', 'OBS Browser Sources'].map((item) => <span key={item}><i />{item}</span>)}
        </div>
      </section>

      <section className="section demo" id="demo">
        <div className="section-heading">
          <div><div className="section-kicker">04 / DEMONSTRASI</div><h2>Intip yang terjadi<br /><em>di balik layar.</em></h2></div>
          <p>Simulasi antarmuka. Data di bawah bukan koneksi live atau akun platform nyata.</p>
        </div>
        <div className="demo-layout">
          <div className="demo-tabs" role="tablist" aria-label="Pilihan demonstrasi">
            {[
              ['chat', MessageIcon, 'Live Chat'],
              ['game', Gamepad2, 'Game Interaktif'],
              ['points', Trophy, 'Leaderboard'],
              ['obs', MonitorUp, 'OBS Overlay'],
            ].map(([id, Icon, label]) => (
              <button role="tab" aria-selected={demo === id} className={demo === id ? 'active' : ''} key={String(id)} onClick={() => setDemo(String(id))}>
                <Icon size={18} />{String(label)}
              </button>
            ))}
          </div>
          <div className="demo-screen">
            {demo === 'chat' && <DemoChat />}
            {demo === 'game' && <DemoGame />}
            {demo === 'points' && <DemoPoints />}
            {demo === 'obs' && <DemoObs />}
          </div>
        </div>
      </section>

      <section className="section games-section">
        <div className="section-heading">
          <div><div className="section-kicker">05 / GAMES & OVERLAY</div><h2>Dari penonton<br />jadi <em>pemain utama.</em></h2></div>
        </div>
        <div className="games-grid">
          {games.map((game, i) => (
            <motion.article key={game.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div className={`game-art game-${i}`}><div className="game-grid" /><span>{game.code}</span><div className="game-orbit" /></div>
              <div className="game-meta"><small>{game.stat}</small><h3>{game.title}</h3><p>{game.description}</p></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section technology" id="teknologi">
        <div className="tech-copy">
          <div className="section-kicker">06 / TEKNOLOGI</div>
          <h2>Modern di permukaan.<br /><em>Terstruktur di inti.</em></h2>
          <p>Arsitektur JULE STUDIO memisahkan dashboard, proses bot, integrasi platform, penyimpanan, lisensi, dan renderer overlay. Event real-time disampaikan melalui SSE serta dukungan REST dan WebSocket.</p>
        </div>
        <div className="tech-stack">
          {[
            ['CLIENT', 'React 19 · TypeScript · Vite'],
            ['SERVER', 'Node.js · Express · SSE / WebSocket'],
            ['INTEGRATIONS', 'TikTok · YouTube · Gemini · Deepgram'],
            ['DATA', 'Supabase · PostgreSQL · Secure Storage'],
            ['DESKTOP', 'Electron · Windows Packaging'],
            ['OVERLAY', 'OBS Browser Sources · Realtime State'],
          ].map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
        </div>
      </section>

      <section className="download" id="download">
        <div className="download-orb" />
        <div>
          <div className="section-kicker">07 / DOWNLOAD</div>
          <h2>Siap bikin chat<br /><em>ikut bermain?</em></h2>
          <p>Unduh JULE STUDIO 3.2.1 Portable untuk Windows. Satukan TikTok LIVE dan YouTube LIVE, lalu bawa game, poin, suara, dan overlay OBS ke siaranmu.</p>
        </div>
        <div className="download-action">
          <button
            className="button primary"
            onClick={() => window.location.assign('https://github.com/kridoreal/JULE_STUDIO_RELEASES/releases/download/v3.2.1/JULE-STUDIO-Portable-3.2.1.exe')}
          >
            <Download size={17} /> Download
          </button>
          <span className="download-count" aria-live="polite">
            {downloadCount.status === 'loading' && 'Memuat jumlah unduhan...'}
            {downloadCount.status === 'loaded' && `${downloadCount.count.toLocaleString('id-ID')} total unduhan`}
            {downloadCount.status === 'error' && 'Jumlah unduhan sementara tidak tersedia'}
          </span>
        </div>
        <div className="release-note"><CircleDot /> Windows Portable · Installer (.exe) · OBS Studio</div>
      </section>

      <footer>
        <Logo compact />
        <nav className="social-links" aria-label="Ikuti JULE STUDIO">
          <a href="https://github.com/kridoreal" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.youtube.com/@kridopratomo" target="_blank" rel="noreferrer" aria-label="YouTube">
            <FaYoutube />
          </a>
          <a href="https://www.tiktok.com/@tomosui" target="_blank" rel="noreferrer" aria-label="TikTok">
            <FaTiktok />
          </a>
          <a href="https://discord.gg/c4bjgCKcj" target="_blank" rel="noreferrer" aria-label="Discord">
            <FaDiscord />
          </a>
        </nav>
        <nav aria-label="Navigasi footer">
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <p>© 2026 JULE STUDIO. All rights reserved.</p>
      </footer>
    </main>
  )
}

function MessageIcon(props: { size?: number }) {
  return <Radio size={props.size} />
}

function DemoChat() {
  return <div className="chat-demo">
    <div className="demo-bar"><b>Unified Live Chat</b><span><i /> 1.248 aktif</span></div>
    {[
      ['AuliaR', 'TikTok', 'Seruuu! lanjut game-nya 🔥'],
      ['RadenDev', 'YouTube', 'Hari ini Warzone mulai?'],
      ['Kayla Y', 'TikTok', 'Aku sudah dapat 250 poin!'],
    ].map(([name, platform, message]) => <div className="chat-line" key={name}><div>{name[0]}</div><span><b>{name} <small>{platform}</small></b><p>{message}</p></span></div>)}
  </div>
}
function DemoGame() {
  return <div className="game-demo"><div className="game-screen"><div className="maze">{Array.from({ length: 40 }).map((_, i) => <i className={i === 7 || i === 32 ? 'wall' : i === 18 ? 'player' : ''} key={i} />)}</div><span className="player-token">K</span></div><aside><small>LABIRIN / SIMULASI</small><b>Lobby terbuka</b><div><span>Player</span><strong>12</strong></div><div><span>Waktu</span><strong>00:42</strong></div></aside></div>
}
function DemoPoints() {
  return <div className="points-demo"><div className="demo-bar"><b>Community Leaderboard</b><span>DEMO DATA</span></div>{[['01','AuliaR','8.420'],['02','RadenDev','7.880'],['03','Kayla Y','6.950']].map(([rank,name,points]) => <div className="rank-line" key={name}><b>{rank}</b><i>{name[0]}</i><span>{name}</span><strong>{points} pts</strong></div>)}</div>
}
function DemoObs() {
  return <div className="obs-demo"><div className="obs-frame"><div className="obs-hud"><span>LIVE</span><b>JULE STUDIO</b></div><div className="obs-chat"><b>LIVE CHAT</b><p><i>A</i> AuliaR: Mantap! 🔥</p><p><i>R</i> RadenDev: +250</p></div><div className="obs-alert"><Trophy /> <span><small>NEW HIGHLIGHT</small><b>Kayla Y · 3.2K</b></span></div></div><aside><small>UNIFIED OBS</small><b>Gaming Layout</b><div className="layer on">HUD <span /></div><div className="layer on">CHAT <span /></div><div className="layer on">INTERACTION <span /></div></aside></div>
}
