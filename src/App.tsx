import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { ArrowRight, ChevronDown, Gamepad2, Menu, X, Radio, Sparkles, Layers3, ShieldCheck, Download, CircleDot, Trophy, MonitorUp, Languages } from 'lucide-react'
import { FaDiscord, FaGithub, FaTiktok, FaYoutube } from 'react-icons/fa6'
import DashboardPreview from './components/DashboardPreview'
import { featureStyles, gameArt } from './data/features'
import { languageOptions, localeCodes, translations, type Language, type SiteCopy } from './data/i18n'

const JuleScene = lazy(() => import('./components/JuleScene'))

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const navIds = ['tentang', 'fitur', 'ekosistem', 'demo', 'teknologi', 'download'] as const
const demoTabIds = ['chat', 'game', 'points', 'obs'] as const
const demoTabIcons = [MessageIcon, Gamepad2, Trophy, MonitorUp] as const

type DownloadCountState =
  | { status: 'loading' }
  | { status: 'loaded'; count: number }
  | { status: 'error' }

type DownloadLinkState =
  | { status: 'loading' }
  | { status: 'loaded'; url: string }
  | { status: 'error' }

const latestReleaseApiUrl = 'https://api.github.com/repos/kridoreal/JULE_STUDIO_RELEASES/releases/latest'
const latestReleasePageUrl = 'https://github.com/kridoreal/JULE_STUDIO_RELEASES/releases/latest'
const releasesApiUrl = 'https://api.github.com/repos/kridoreal/JULE_STUDIO_RELEASES/releases'
const portableAssetPattern = /^JULE-STUDIO-Portable-.+\.exe$/i

function getPortableAssets(payload: unknown): Array<Record<string, unknown> & { name: string }> {
  if (typeof payload !== 'object' || payload === null || !('assets' in payload) || !Array.isArray(payload.assets)) {
    throw new Error('GitHub release response did not contain an asset list.')
  }

  const assets: unknown[] = payload.assets
  return assets.filter((item: unknown): item is Record<string, unknown> & { name: string } => (
    typeof item === 'object' &&
    item !== null &&
    'name' in item &&
    typeof item.name === 'string' &&
    portableAssetPattern.test(item.name)
  ))
}

function getLatestReleaseDownloadUrl(payload: unknown): string {
  const asset = getPortableAssets(payload)[0]
  if (
    !asset ||
    typeof asset.browser_download_url !== 'string' ||
    !asset.browser_download_url.startsWith('https://github.com/kridoreal/JULE_STUDIO_RELEASES/releases/download/')
  ) {
    throw new Error('GitHub release response did not contain a valid download URL.')
  }

  return asset.browser_download_url
}

function getReleaseDownloadCount(payload: unknown): number {
  if (!Array.isArray(payload)) {
    throw new Error('GitHub releases response did not contain a release list.')
  }

  return payload.reduce((releaseTotal: number, release: unknown) => (
    getPortableAssets(release).reduce((assetTotal, asset) => {
      const count = asset.download_count
      if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 0) {
        throw new Error('GitHub release response did not contain a valid download count.')
      }

      const total = assetTotal + count
      if (!Number.isSafeInteger(total)) {
        throw new Error('GitHub release download count exceeded the safe integer range.')
      }
      return total
    }, releaseTotal)
  ), 0)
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
  const [language, setLanguage] = useState<Language>('id')
  const [webglAvailable, setWebglAvailable] = useState(true)
  const [downloadCount, setDownloadCount] = useState<DownloadCountState>({ status: 'loading' })
  const [downloadLink, setDownloadLink] = useState<DownloadLinkState>({ status: 'loading' })
  const copy = translations[language]

  useEffect(() => {
    const canvas = document.createElement('canvas')
    setWebglAvailable(Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')))
  }, [])

  useEffect(() => {
    document.documentElement.lang = localeCodes[language]
    document.title = copy.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.hero.description)
  }, [copy, language])

  useEffect(() => {
    const controller = new AbortController()

    const loadDownloadLink = async () => {
      try {
        const response = await fetch(
          latestReleaseApiUrl,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        )

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}.`)
        }

        const payload: unknown = await response.json()
        setDownloadLink({ status: 'loaded', url: getLatestReleaseDownloadUrl(payload) })
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Unable to load the latest JULE STUDIO download link.', error)
        setDownloadLink({ status: 'error' })
      }
    }

    void loadDownloadLink()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const loadDownloadCount = async () => {
      try {
        let total = 0
        for (let page = 1; ; page += 1) {
          const response = await fetch(`${releasesApiUrl}?per_page=100&page=${page}`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          })

          if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}.`)
          }

          const payload: unknown = await response.json()
          if (!Array.isArray(payload)) {
            throw new Error('GitHub releases response did not contain a release list.')
          }

          const pageCount = getReleaseDownloadCount(payload)
          total += pageCount
          if (!Number.isSafeInteger(total)) {
            throw new Error('GitHub release download count exceeded the safe integer range.')
          }
          if (payload.length < 100) break
        }

        setDownloadCount({ status: 'loaded', count: total })
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Unable to load JULE STUDIO download count across releases.', error)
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
        <nav aria-label={copy.nav.aria} className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {copy.nav.items.map((label, index) => (
            <button key={navIds[index]} onClick={() => scrollTo(navIds[index])}>{label}</button>
          ))}
        </nav>
        <label className="language-picker">
          <Languages size={16} aria-hidden="true" />
          <span className="visually-hidden">{copy.languageLabel}</span>
          <select
            aria-label={copy.languageLabel}
            value={language}
            onChange={(event) => {
              const selected = languageOptions.find((option) => option.value === event.target.value)
              if (selected) setLanguage(selected.value)
            }}
          >
            {languageOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <button className="nav-cta" onClick={() => scrollTo('download')}>{copy.nav.cta} <ArrowRight size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="beranda">
        <div className="grid-bg" />
        <div className="hero-glow one" /><div className="hero-glow two" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><span /> {copy.hero.eyebrow} 3.2.1 <b>{copy.hero.badge}</b></div>
          <h1>{copy.hero.title}<br /><em>{copy.hero.accent}</em></h1>
          <p>{copy.hero.description}</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => scrollTo('fitur')}>{copy.hero.explore} <ArrowRight size={17} /></button>
            <button className="button secondary" onClick={() => scrollTo('demo')}>{copy.hero.demo}</button>
          </div>
          <div className="hero-proof">
            <div><b>2</b><span>{copy.hero.stats[0]}</span></div>
            <div><b>6+</b><span>{copy.hero.stats[1]}</span></div>
            <div><b>6</b><span>{copy.hero.stats[2]}</span></div>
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
          <div className="floating-card card-a"><Radio size={16} /><span><small>{copy.demo.chatTitle}</small><b>{copy.preview.active}</b></span></div>
          <div className="floating-card card-b"><Trophy size={16} /><span><small>{copy.demo.tabs[2]}</small><b>+250</b></span></div>
          <div className="floating-card card-c"><CircleDot size={16} /><span><small>JULE STUDIO</small><b>{copy.preview.stable}</b></span></div>
        </motion.div>
        <button className="scroll-cue" onClick={() => scrollTo('tentang')} aria-label={copy.hero.scroll}><ChevronDown /></button>
      </section>

      <section className="section about" id="tentang">
        <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
          <div className="section-kicker">{copy.about.kicker}</div>
          <h2>{copy.about.title}<br /><em>{copy.about.accent}</em></h2>
          <p>{copy.about.paragraphs[0]}</p>
          <p>{copy.about.paragraphs[1]}</p>
          <div className="about-points">
            <div><ShieldCheck /><span><b>{copy.about.controlTitle}</b><small>{copy.about.controlDetail}</small></span></div>
            <div><Layers3 /><span><b>{copy.about.connectedTitle}</b><small>{copy.about.connectedDetail}</small></span></div>
          </div>
        </motion.div>
        <motion.div className="about-visual" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <DashboardPreview copy={copy.preview} />
        </motion.div>
      </section>

      <section className="section features" id="fitur">
        <div className="section-heading">
          <div><div className="section-kicker">{copy.featuresSection.kicker}</div><h2>{copy.featuresSection.title}<br /><em>{copy.featuresSection.accent}</em></h2></div>
          <p>{copy.featuresSection.description}</p>
        </div>
        <div className="feature-grid">
          {copy.features.map((feature, i) => {
            const Icon = featureStyles[i].icon
            return (
              <motion.article className={`feature-card accent-${featureStyles[i].accent}`} key={feature.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ delay: i * 0.05 }}>
                <div className="feature-icon"><Icon /></div>
                <small>{feature.label}</small>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <button onClick={() => scrollTo('demo')} aria-label={`${copy.featuresSection.cardAria} ${feature.title}`}>{copy.featuresSection.cardCta} <ArrowRight size={14} /></button>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="section ecosystem" id="ekosistem">
        <div className="ecosystem-head">
          <div className="section-kicker">{copy.ecosystem.kicker}</div>
          <h2>{copy.ecosystem.title}<br /><em>{copy.ecosystem.accent}</em></h2>
        </div>
        <div className="flow">
          <article className="platform-node tiktok"><div className="node-logo">♪</div><small>TIKTOK LIVE</small><b>{copy.ecosystem.tiktok}</b></article>
          <div className="flow-line"><span /><span /><span /></div>
          <article className="core-node"><img src="/assets/jule-icon.png" alt="" /><small>JULE ENGINE</small><b>{copy.ecosystem.engine}</b></article>
          <div className="flow-line reverse"><span /><span /><span /></div>
          <article className="platform-node youtube"><div className="node-logo">▶</div><small>YOUTUBE LIVE</small><b>{copy.ecosystem.youtube}</b></article>
        </div>
        <div className="ecosystem-output">
          {copy.ecosystem.outputs.map((item) => <span key={item}><i />{item}</span>)}
        </div>
      </section>

      <section className="section demo" id="demo">
        <div className="section-heading">
          <div><div className="section-kicker">{copy.demo.kicker}</div><h2>{copy.demo.title}<br /><em>{copy.demo.accent}</em></h2></div>
          <p>{copy.demo.disclaimer}</p>
        </div>
        <div className="demo-layout">
          <div className="demo-tabs" role="tablist" aria-label={copy.demo.tablist}>
            {copy.demo.tabs.map((label, index) => {
              const id = demoTabIds[index]
              const Icon = demoTabIcons[index]
              return (
                <button role="tab" aria-selected={demo === id} className={demo === id ? 'active' : ''} key={id} onClick={() => setDemo(id)}>
                  <Icon size={18} />{label}
                </button>
              )
            })}
          </div>
          <div className="demo-screen">
            {demo === 'chat' && <DemoChat copy={copy.demo} />}
            {demo === 'game' && <DemoGame copy={copy.demo} />}
            {demo === 'points' && <DemoPoints copy={copy.demo} />}
            {demo === 'obs' && <DemoObs copy={copy.demo} />}
          </div>
        </div>
      </section>

      <section className="section games-section">
        <div className="section-heading">
          <div><div className="section-kicker">{copy.gamesSection.kicker}</div><h2>{copy.gamesSection.title}<br /><em>{copy.gamesSection.accent}</em></h2></div>
        </div>
        <div className="games-grid">
          {copy.games.map((game, i) => (
            <motion.article key={game.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div className={`game-art game-${i}`}><div className="game-grid" /><span>{gameArt[i].code}</span><div className="game-orbit" /></div>
              <div className="game-meta"><small>{game.stat}</small><h3>{game.title}</h3><p>{game.description}</p></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section technology" id="teknologi">
        <div className="tech-copy">
          <div className="section-kicker">{copy.technology.kicker}</div>
          <h2>{copy.technology.title}<br /><em>{copy.technology.accent}</em></h2>
          <p>{copy.technology.description}</p>
        </div>
        <div className="tech-stack">
          {[
            'React 19 · TypeScript · Vite',
            'Node.js · Express · SSE / WebSocket',
            'TikTok · YouTube · Gemini · Deepgram',
            'Supabase · PostgreSQL · Secure Storage',
            'Electron · Windows Packaging',
            'OBS Browser Sources · Realtime State',
          ].map((value, index) => <div key={copy.technology.labels[index]}><small>{copy.technology.labels[index]}</small><b>{value}</b></div>)}
        </div>
      </section>

      <section className="download" id="download">
        <div className="download-orb" />
        <div>
          <div className="section-kicker">{copy.download.kicker}</div>
          <h2>{copy.download.title}<br /><em>{copy.download.accent}</em></h2>
          <p>{copy.download.description}</p>
        </div>
        <div className="download-action">
          <button
            className="button primary"
            onClick={() => window.location.assign(downloadLink.status === 'loaded' ? downloadLink.url : latestReleasePageUrl)}
          >
            <Download size={17} /> {copy.download.button}
          </button>
          <span className="download-count" aria-live="polite">
            {downloadCount.status === 'loading' && copy.download.countLoading}
            {downloadCount.status === 'loaded' && `${new Intl.NumberFormat(localeCodes[language]).format(downloadCount.count)} ${copy.download.countSuffix}`}
            {downloadCount.status === 'error' && copy.download.countError}
          </span>
        </div>
        <div className="release-note"><CircleDot /> {copy.download.note}</div>
      </section>

      <footer>
        <Logo compact />
        <nav className="social-links" aria-label={copy.footer.social}>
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
        <nav aria-label={copy.footer.nav}>
          {copy.nav.items.map((label, index) => <button key={navIds[index]} onClick={() => scrollTo(navIds[index])}>{label}</button>)}
        </nav>
        <p>{copy.footer.copyright}</p>
      </footer>
      <Analytics />
    </main>
  )
}

function MessageIcon(props: { size?: number }) {
  return <Radio size={props.size} />
}

function DemoChat({ copy }: { copy: SiteCopy['demo'] }) {
  return <div className="chat-demo">
    <div className="demo-bar"><b>{copy.chatTitle}</b><span><i /> 1.248 {copy.active}</span></div>
    {[
      ['AuliaR', 'TikTok', copy.messages[0]],
      ['RadenDev', 'YouTube', copy.messages[1]],
      ['Kayla Y', 'TikTok', copy.messages[2]],
    ].map(([name, platform, message]) => <div className="chat-line" key={name}><div>{name[0]}</div><span><b>{name} <small>{platform}</small></b><p>{message}</p></span></div>)}
  </div>
}
function DemoGame({ copy }: { copy: SiteCopy['demo'] }) {
  return <div className="game-demo"><div className="game-screen"><div className="maze">{Array.from({ length: 40 }).map((_, i) => <i className={i === 7 || i === 32 ? 'wall' : i === 18 ? 'player' : ''} key={i} />)}</div><span className="player-token">K</span></div><aside><small>{copy.gameLabel}</small><b>{copy.lobbyOpen}</b><div><span>{copy.player}</span><strong>12</strong></div><div><span>{copy.time}</span><strong>00:42</strong></div></aside></div>
}
function DemoPoints({ copy }: { copy: SiteCopy['demo'] }) {
  return <div className="points-demo"><div className="demo-bar"><b>{copy.leaderboardTitle}</b><span>{copy.demoData}</span></div>{[['01','AuliaR','8.420'],['02','RadenDev','7.880'],['03','Kayla Y','6.950']].map(([rank,name,points]) => <div className="rank-line" key={name}><b>{rank}</b><i>{name[0]}</i><span>{name}</span><strong>{points} {copy.points}</strong></div>)}</div>
}
function DemoObs({ copy }: { copy: SiteCopy['demo'] }) {
  return <div className="obs-demo"><div className="obs-frame"><div className="obs-hud"><span>LIVE</span><b>JULE STUDIO</b></div><div className="obs-chat"><b>{copy.obsTitle}</b><p><i>A</i> AuliaR: {copy.obsMessage1}</p><p><i>R</i> RadenDev: {copy.obsMessage2}</p></div><div className="obs-alert"><Trophy /> <span><small>{copy.newHighlight}</small><b>Kayla Y · 3.2K</b></span></div></div><aside><small>UNIFIED OBS</small><b>{copy.obsLayout}</b><div className="layer on">{copy.hud} <span /></div><div className="layer on">{copy.chat} <span /></div><div className="layer on">{copy.interaction} <span /></div></aside></div>
}
