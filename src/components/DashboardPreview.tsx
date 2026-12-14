import { Activity, Gift, MessageSquare, Radio, Signal } from 'lucide-react'
import type { SiteCopy } from '../data/i18n'

export default function DashboardPreview({ copy }: { copy: SiteCopy['preview'] }) {
  return (
    <div className="preview-shell" aria-label={copy.aria}>
      <div className="preview-top">
        <div className="brand-mini"><span className="brand-mark" />JULE <b>STUDIO</b></div>
        <div className="preview-status"><span /> {copy.liveControl}</div>
      </div>
      <div className="preview-grid">
        <aside className="preview-side">
          {[copy.control, copy.chat, copy.games, copy.community].map((item, i) => (
            <div className={i === 0 ? 'active' : ''} key={item}><span />{item}</div>
          ))}
        </aside>
        <div className="preview-main">
          <div className="metric-row">
            <div><Radio /><span><b>{copy.live}</b>{copy.platform}</span><strong>TikTok</strong></div>
            <div><MessageSquare /><span><b>1.248</b>{copy.messages}</span><strong>{copy.active}</strong></div>
            <div><Activity /><span><b>98%</b>{copy.health}</span><strong>{copy.stable}</strong></div>
          </div>
          <div className="preview-feed">
            <div className="feed-head"><span>{copy.liveActivity}</span><Signal size={14} /></div>
            {[
              ['AR', 'AuliaR', 'chat', copy.sampleChat],
              ['RD', 'RadenDev', 'gift', copy.sampleGift],
              ['KY', 'Kayla Y', 'chat', copy.samplePoints],
            ].map(([avatar, name, type, message]) => (
              <div className="feed-item" key={name}>
                <div className={`feed-avatar ${type}`}>{type === 'gift' ? <Gift size={14} /> : avatar}</div>
                <div><b>{name}</b><span>{message}</span></div>
                <time>{copy.now}</time>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
