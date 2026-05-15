import { useState } from 'react'
import LeadsTracker from './pages/LeadsTracker.jsx'
import WaComposer from './pages/WaComposer.jsx'

export default function App() {
  const [page, setPage] = useState('home')

  if (page === 'leads') return <LeadsTracker onBack={() => setPage('home')} />
  if (page === 'wa') return <WaComposer onBack={() => setPage('home')} />

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', overflow: 'hidden', position: 'relative' }}>
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        pointerEvents: 'none'
      }} />
      {/* Glow blobs */}
      <div style={{ position:'fixed', top:'-10%', left:'-5%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'fixed', bottom:'-15%', right:'-5%', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 960, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ paddingTop: 64, paddingBottom: 80, textAlign: 'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(34,211,238,0.08)', border:'1px solid rgba(34,211,238,0.2)', borderRadius:999, padding:'6px 16px', fontSize:12, color:'var(--accent)', fontWeight:600, letterSpacing:1, textTransform:'uppercase', marginBottom:28 }}>
            <i className="ti ti-map-pin" style={{ fontSize:13 }} />
            UK Leads Hub
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight:800, lineHeight:1.1, letterSpacing:-1, marginBottom:20 }}>
            Your UK event<br />
            <span style={{ background:'linear-gradient(135deg, #22d3ee, #10b981)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>outreach toolkit</span>
          </h1>
          <p style={{ fontSize:16, color:'var(--text2)', maxWidth:520, margin:'0 auto 48px', lineHeight:1.7 }}>
            Find UK events, festivals, wedding planners &amp; photographers — then message every contact in minutes.
          </p>

          {/* Tool cards */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:20, textAlign:'left' }}>
            <ToolCard
              icon="ti-map-pin"
              accent="#22d3ee"
              badge="94 leads"
              title="UK Events & Leads Tracker"
              desc="Browse 94+ UK events, festivals, county shows, food fairs, wedding planners and photographers. Update statuses, add notes, and find new leads via live AI search."
              features={['94 pre-loaded UK leads','AI-powered live search for new events','Filter by city, category & status','Expand any lead for full contact details']}
              btnLabel="Open Leads Tracker"
              onClick={() => setPage('leads')}
              btnColor="#22d3ee"
            />
            <ToolCard
              icon="ti-brand-whatsapp"
              accent="#10b981"
              badge="bulk messaging"
              title="WhatsApp Message Composer"
              desc="Upload your Excel contacts list, write a personalised message with dynamic tags, and open WhatsApp for each contact pre-filled — ready to send in seconds."
              features={['Upload any .xlsx / .csv file','Dynamic tags: {{name}}, {{event}}, {{location}}','Save & reuse message templates','Track who you\'ve messaged']}
              btnLabel="Open WA Composer"
              onClick={() => setPage('wa')}
              btnColor="#10b981"
            />
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign:'center', paddingBottom:40, color:'var(--text3)', fontSize:12 }}>
          UK Leads Hub · Built for event outreach · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  )
}

function ToolCard({ icon, accent, badge, title, desc, features, btnLabel, onClick, btnColor }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${hov ? accent + '40' : 'var(--border)'}`,
        borderRadius: 20,
        padding: '28px 28px 24px',
        transition: 'all 0.2s',
        cursor: 'pointer',
        transform: hov ? 'translateY(-2px)' : 'none',
        boxShadow: hov ? `0 12px 40px ${accent}15` : 'none',
      }}
      onClick={onClick}
    >
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <div style={{ width:44, height:44, borderRadius:12, background:`${accent}15`, border:`1px solid ${accent}30`, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <i className={`ti ${icon}`} style={{ fontSize:22, color:accent }} />
        </div>
        <span style={{ fontSize:11, fontWeight:700, color:accent, background:`${accent}12`, border:`1px solid ${accent}25`, borderRadius:999, padding:'3px 10px', textTransform:'uppercase', letterSpacing:.8 }}>{badge}</span>
      </div>
      <h2 style={{ fontSize:19, fontWeight:700, marginBottom:10, fontFamily:'var(--font-head)', color:'var(--text)' }}>{title}</h2>
      <p style={{ fontSize:13.5, color:'var(--text2)', lineHeight:1.65, marginBottom:20 }}>{desc}</p>
      <ul style={{ listStyle:'none', marginBottom:24 }}>
        {features.map(f => (
          <li key={f} style={{ display:'flex', alignItems:'flex-start', gap:8, fontSize:12.5, color:'var(--text2)', marginBottom:7 }}>
            <i className="ti ti-check" style={{ fontSize:13, color:accent, marginTop:1, flexShrink:0 }} />
            {f}
          </li>
        ))}
      </ul>
      <button style={{
        width:'100%', padding:'11px 0', borderRadius:10, fontWeight:700, fontSize:13.5,
        background: hov ? btnColor : 'transparent',
        color: hov ? '#fff' : btnColor,
        border: `1.5px solid ${btnColor}`,
        transition:'all 0.2s',
        fontFamily:'var(--font-head)',
        letterSpacing:.3
      }}>
        {btnLabel} →
      </button>
    </div>
  )
}
