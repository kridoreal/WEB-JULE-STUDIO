import { Activity, Gift, MessageSquare, Radio, Signal } from 'lucide-react'

export default function DashboardPreview() {
  return (
    <div className="preview-shell" aria-label="Pratinjau dashboard JULE STUDIO">
      <div className="preview-top">
        <div className="brand-mini"><span className="brand-mark" />JULE <b>STUDIO</b></div>
        <div className="preview-status"><span /> LIVE CONTROL</div>
      </div>
      <div className="preview-grid">
        <aside className="preview-side">
          {['Control', 'Chat', 'Games', 'Community'].map((item, i) => (
            <div className={i === 0 ? 'active' : ''} key={item}><span />{item}</div>
          ))}
        </aside>
        <div className="preview-main">
          <div className="metric-row">
            <div><Radio /><span><b>LIVE</b>Platform</span><strong>TikTok</strong></div>
            <div><MessageSquare /><span><b>1.248</b>Messages</span><strong>Active</strong></div>
            <div><Activity /><span><b>98%</b>Health</span><strong>Stable</strong></div>
          </div>
          <div className="preview-feed">
            <div className="feed-head"><span>LIVE ACTIVITY</span><Signal size={14} /></div>
            {[
              ['AR', 'AuliaR', 'chat', 'Seruuu! lanjut game-nya 🔥'],
              ['RD', 'RadenDev', 'gift', 'Mengirim Gift Starlight'],
              ['KY', 'Kayla Y', 'chat', '+250 poin dari interaksi'],
            ].map(([avatar, name, type, message]) => (
              <div className="feed-item" key={name}>
                <div className={`feed-avatar ${type}`}>{type === 'gift' ? <Gift size={14} /> : avatar}</div>
                <div><b>{name}</b><span>{message}</span></div>
                <time>now</time>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
