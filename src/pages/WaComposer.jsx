import { useState, useRef, useCallback } from 'react'
import * as XLSX from 'xlsx'

const TEMPLATES = [
  { id: 1, label: 'Event intro', text: 'Hi {{name}} 👋 I came across your event *{{event}}* and would love to discuss how we can work together. We specialise in event services across the UK. Would you be open to a quick chat? 😊' },
  { id: 2, label: 'Photography offer', text: 'Hello {{name}}, I noticed you organise amazing events in {{location}}! We offer professional event & wedding photography across the UK. Could I share our portfolio with you? 📸' },
  { id: 3, label: 'Follow-up', text: 'Hi {{name}}, just following up on my previous message! We\'d love to support *{{event}}* with our services. Let me know if you\'d like more info 🙏' },
  { id: 4, label: 'Business intro', text: 'Hi {{name}}! We work with event organisers like yourself across the UK. We\'d love to explore how we can add value to *{{event}}* — would you be open to a brief call this week?' },
]

function cleanPhone(raw) {
  if (!raw) return null
  let n = String(raw).replace(/[\s\-().+]/g, '')
  if (n.startsWith('00')) n = n.slice(2)
  if (n.startsWith('0')) n = '44' + n.slice(1)
  if (!/^\d{7,15}$/.test(n)) return null
  return n
}

function applyTemplate(text, c) {
  return text
    .replace(/\{\{name\}\}/gi, c.name || 'there')
    .replace(/\{\{event\}\}/gi, c.event || 'your event')
    .replace(/\{\{location\}\}/gi, c.location || 'your area')
    .replace(/\{\{company\}\}/gi, c.company || 'your company')
    .replace(/\{\{category\}\}/gi, c.category || 'your field')
}

export default function WaComposer({ onBack }) {
  const [step, setStep] = useState(1)
  const [contacts, setContacts] = useState([])
  const [headers, setHeaders] = useState([])
  const [colMap, setColMap] = useState({ name: '', phone: '', event: '', location: '', company: '', category: '' })
  const [templates, setTemplates] = useState(TEMPLATES)
  const [selTpl, setSelTpl] = useState(1)
  const [msg, setMsg] = useState(TEMPLATES[0].text)
  const [newLabel, setNewLabel] = useState('')
  const [sent, setSent] = useState({})
  const [preview, setPreview] = useState(null)
  const [search, setSearch] = useState('')
  const [fileName, setFileName] = useState('')
  const fileRef = useRef()

  const handleFile = useCallback(e => {
    const file = e.target.files[0]
    if (!file) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = ev => {
      const wb = XLSX.read(ev.target.result, { type: 'array' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' })
      if (rows.length < 2) return
      const hdrs = rows[0].map(String)
      setHeaders(hdrs)
      const auto = { name: '', phone: '', event: '', location: '', company: '', category: '' }
      hdrs.forEach(h => {
        const l = h.toLowerCase()
        if (!auto.name && l.includes('name')) auto.name = h
        if (!auto.phone && (l.includes('phone') || l.includes('mobile') || l.includes('whatsapp') || l.includes('number'))) auto.phone = h
        if (!auto.event && l.includes('event')) auto.event = h
        if (!auto.location && (l.includes('location') || l.includes('city') || l.includes('town'))) auto.location = h
        if (!auto.company && (l.includes('company') || l.includes('org') || l.includes('business'))) auto.company = h
        if (!auto.category && (l.includes('category') || l.includes('type'))) auto.category = h
      })
      setColMap(auto)
      setContacts(rows.slice(1).filter(r => r.some(c => c !== '')).map((r, i) => { const o = { _id: i }; hdrs.forEach((h, j) => { o[h] = r[j] ?? '' }); return o }))
      setStep(2)
    }
    reader.readAsArrayBuffer(file)
  }, [])

  const mapped = contacts.map(c => ({
    _id: c._id, _raw: c,
    name: colMap.name ? String(c[colMap.name] || '').trim() : '',
    phone: colMap.phone ? String(c[colMap.phone] || '').trim() : '',
    event: colMap.event ? String(c[colMap.event] || '').trim() : '',
    location: colMap.location ? String(c[colMap.location] || '').trim() : '',
    company: colMap.company ? String(c[colMap.company] || '').trim() : '',
    category: colMap.category ? String(c[colMap.category] || '').trim() : '',
  }))
  const valid = mapped.filter(c => cleanPhone(c.phone))
  const invalid = mapped.length - valid.length
  const filtered = valid.filter(c => { const s = search.toLowerCase(); return !s || c.name.toLowerCase().includes(s) || c.phone.includes(s) })
  const sentCount = Object.keys(sent).length

  const stepLabels = ['', 'Upload Excel', 'Map Columns', 'Compose Message', 'Send Messages']

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Nav */}
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16, height: 56, position: 'sticky', top: 0, zIndex: 100 }}>
        <button onClick={onBack} style={{ background: 'none', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, padding: '4px 8px', borderRadius: 6 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 15 }} /> Home
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
        <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, color: 'var(--green)' }}>
          <i className="ti ti-brand-whatsapp" style={{ marginRight: 6 }} />WhatsApp Message Composer
        </span>
      </div>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px' }}>
        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 36 }}>
          {[1, 2, 3, 4].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < 3 ? 1 : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, background: step > s ? 'var(--green)' : step === s ? 'rgba(16,185,129,0.15)' : 'var(--bg3)', color: step > s ? '#fff' : step === s ? 'var(--green)' : 'var(--text3)', border: step === s ? '2px solid var(--green)' : 'none', transition: 'all 0.2s', fontFamily: 'var(--font-head)' }}>
                  {step > s ? <i className="ti ti-check" style={{ fontSize: 14 }} /> : s}
                </div>
                <span style={{ fontSize: 10.5, color: step >= s ? 'var(--text2)' : 'var(--text3)', fontWeight: step === s ? 600 : 400, whiteSpace: 'nowrap' }}>{stepLabels[s]}</span>
              </div>
              {i < 3 && <div style={{ flex: 1, height: 2, background: step > s ? 'var(--green)' : 'var(--border)', margin: '0 8px', marginBottom: 18, borderRadius: 2 }} />}
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div onClick={() => fileRef.current.click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { const dt = new DataTransfer(); dt.items.add(f); fileRef.current.files = dt.files; handleFile({ target: fileRef.current }) } }}
            style={{ border: '2px dashed var(--border2)', borderRadius: 20, padding: '4rem 2rem', textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s, background 0.2s', background: 'rgba(16,185,129,0.02)' }}>
            <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" style={{ display: 'none' }} onChange={handleFile} />
            <i className="ti ti-file-spreadsheet" style={{ fontSize: 56, color: 'var(--green)', display: 'block', marginBottom: 16 }} />
            <p style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', margin: '0 0 8px', fontFamily: 'var(--font-head)' }}>Drop your Excel / CSV file here</p>
            <p style={{ fontSize: 13.5, color: 'var(--text2)', margin: '0 0 24px' }}>Supports .xlsx, .xls, .csv — needs at least Name and Phone columns</p>
            <button style={{ background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 28px', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-head)' }}>Choose File</button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <i className="ti ti-file-spreadsheet" style={{ fontSize: 20, color: 'var(--green)' }} />
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>{fileName}</span>
                <span style={{ fontSize: 12, color: 'var(--text3)' }}>— {contacts.length} rows</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 16 }}>Map your columns. <strong style={{ color: 'var(--text)' }}>Name</strong> and <strong style={{ color: 'var(--text)' }}>Phone</strong> are required. Others enable personalised messages.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[['name', 'Name *', 'ti-user'], ['phone', 'Phone / WhatsApp *', 'ti-brand-whatsapp'], ['event', 'Event name', 'ti-calendar-event'], ['location', 'Location', 'ti-map-pin'], ['company', 'Company / Org', 'ti-building'], ['category', 'Category', 'ti-tag']].map(([key, label, icon]) => (
                  <div key={key}>
                    <label style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                      <i className={`ti ${icon}`} style={{ fontSize: 13, color: 'var(--green)' }} />{label}
                    </label>
                    <select value={colMap[key]} onChange={e => setColMap(m => ({ ...m, [key]: e.target.value }))} style={{ width: '100%' }}>
                      <option value="">— not mapped —</option>
                      {headers.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>
                <span style={{ color: 'var(--green)', fontWeight: 600 }}>{valid.length} valid contacts</span>
                {invalid > 0 && <span style={{ color: 'var(--red)', marginLeft: 10 }}>· {invalid} skipped (no valid phone)</span>}
              </div>
              <button onClick={() => valid.length > 0 && setStep(3)} style={{ background: valid.length > 0 ? 'var(--green)' : 'var(--bg3)', color: valid.length > 0 ? '#fff' : 'var(--text3)', border: 'none', borderRadius: 10, padding: '10px 24px', fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-head)', cursor: valid.length > 0 ? 'pointer' : 'not-allowed' }}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', marginBottom: 16 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: 1 }}>Templates</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {templates.map(t => (
                  <div key={t.id} style={{ display: 'flex' }}>
                    <button onClick={() => { setSelTpl(t.id); setMsg(t.text) }} style={{ fontSize: 12, padding: '5px 12px', borderRadius: '8px 0 0 8px', background: selTpl === t.id ? 'var(--green)' : 'var(--bg3)', color: selTpl === t.id ? '#fff' : 'var(--text2)', border: `1px solid ${selTpl === t.id ? 'var(--green)' : 'var(--border)'}`, borderRight: 'none', fontWeight: selTpl === t.id ? 600 : 400 }}>{t.label}</button>
                    <button onClick={() => { setTemplates(ts => ts.filter(x => x.id !== t.id)); if (selTpl === t.id && templates.length > 1) { const r = templates.filter(x => x.id !== t.id); setSelTpl(r[0].id); setMsg(r[0].text) } }} style={{ fontSize: 11, padding: '5px 8px', borderRadius: '0 8px 8px 0', background: selTpl === t.id ? '#059669' : 'var(--bg3)', color: selTpl === t.id ? '#fff' : 'var(--text3)', border: `1px solid ${selTpl === t.id ? 'var(--green)' : 'var(--border)'}` }}>×</button>
                  </div>
                ))}
              </div>
              <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={6} placeholder="Type your WhatsApp message…" style={{ width: '100%', fontSize: 14, lineHeight: 1.7, resize: 'vertical', boxSizing: 'border-box' }} />
              <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text3)' }}>Insert:</span>
                {['{{name}}', '{{event}}', '{{location}}', '{{company}}', '{{category}}'].map(tag => (
                  <button key={tag} onClick={() => setMsg(m => m + tag)} style={{ fontSize: 11.5, padding: '3px 10px', borderRadius: 6, background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--accent)', fontFamily: 'monospace' }}>{tag}</button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <input placeholder="Save as new template…" value={newLabel} onChange={e => setNewLabel(e.target.value)} style={{ flex: 1 }} />
                <button onClick={() => { if (!newLabel.trim()) return; setTemplates(ts => [...ts, { id: Date.now(), label: newLabel.trim(), text: msg }]); setNewLabel('') }} style={{ background: 'transparent', color: 'var(--green)', border: '1.5px solid var(--green)', borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 600 }}>Save</button>
              </div>
            </div>
            {valid.length > 0 && (
              <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px', marginBottom: 16 }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: 1 }}>Preview — {valid[0].name || 'Contact 1'}</p>
                <div style={{ background: '#DCF8C6', borderRadius: '2px 14px 14px 14px', padding: '12px 16px', fontSize: 14, color: '#111', lineHeight: 1.7, maxWidth: 440, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {applyTemplate(msg, valid[0]) || <span style={{ color: '#999' }}>Your message will appear here…</span>}
                </div>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => setStep(2)} style={{ background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 20px', fontSize: 13.5, fontWeight: 600 }}>← Back</button>
              <button onClick={() => setStep(4)} style={{ background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 28px', fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-head)' }}>Send to {valid.length} contacts →</button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 16 }}>
              {[['ti-users', valid.length, 'Total', 'rgba(34,211,238,0.08)', '#22d3ee'], ['ti-circle-check', sentCount, 'Opened', 'rgba(16,185,129,0.08)', '#10b981'], ['ti-clock', valid.length - sentCount, 'Remaining', 'rgba(245,158,11,0.08)', '#f59e0b']].map(([ic, val, lbl, bg, col]) => (
                <div key={lbl} style={{ background: bg, border: `1px solid ${col}30`, borderRadius: 12, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <i className={`ti ${ic}`} style={{ fontSize: 16, color: col }} />
                    <span style={{ fontSize: 26, fontWeight: 700, color: col, fontFamily: 'var(--font-head)' }}>{val}</span>
                  </div>
                  <span style={{ fontSize: 12, color: col, fontWeight: 600 }}>{lbl}</span>
                </div>
              ))}
            </div>
            <div style={{ height: 6, background: 'var(--bg3)', borderRadius: 6, marginBottom: 16, overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--green), #34d399)', borderRadius: 6, transition: 'width 0.3s', width: valid.length > 0 ? `${Math.round(sentCount / valid.length * 100)}%` : '0%' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input placeholder="Search contacts…" value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1 }} />
              <button onClick={() => setStep(3)} style={{ background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 14px', fontSize: 13 }}>← Edit message</button>
            </div>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px 90px 110px', gap: 8, padding: '8px 16px', background: 'var(--bg3)', borderBottom: '1px solid var(--border)' }}>
                {['Contact', 'Phone', 'Status', 'Action'].map(h => <div key={h} style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</div>)}
              </div>
              {filtered.map(c => {
                const ph = cleanPhone(c.phone)
                const m = applyTemplate(msg, c)
                const link = `https://wa.me/${ph}?text=${encodeURIComponent(m)}`
                const isSent = sent[c._id]
                return (
                  <div key={c._id} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 90px 110px', gap: 8, padding: '10px 16px', alignItems: 'center', borderBottom: '1px solid var(--border)', background: isSent ? 'rgba(16,185,129,0.04)' : 'transparent', opacity: isSent ? 0.75 : 1 }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13.5, color: 'var(--text)' }}>{c.name || <span style={{ color: 'var(--text3)' }}>No name</span>}</div>
                      {c.event && <div style={{ fontSize: 11.5, color: 'var(--text3)' }}>{c.event}</div>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', fontFamily: 'monospace' }}>+{ph}</div>
                    <div>
                      {isSent
                        ? <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}><i className="ti ti-circle-check" style={{ fontSize: 13 }} /> Sent</span>
                        : <span style={{ fontSize: 12, color: 'var(--text3)' }}>Pending</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <a href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(s => ({ ...s, [c._id]: true }))}
                        style={{ background: isSent ? '#059669' : 'var(--green)', color: '#fff', borderRadius: 8, padding: '6px 10px', fontSize: 12, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}>
                        <i className="ti ti-brand-whatsapp" style={{ fontSize: 13 }} />{isSent ? 'Resend' : 'Open'}
                      </a>
                      <button onClick={() => setPreview(c)} title="Preview" style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 8px', color: 'var(--text2)', fontSize: 13 }}>
                        <i className="ti ti-eye" style={{ fontSize: 14 }} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 10, lineHeight: 1.7 }}>Click <strong style={{ color: 'var(--text2)' }}>Open</strong> to launch WhatsApp with the personalised message pre-filled. Press Send once in WhatsApp. Status updates automatically.</p>
          </div>
        )}
      </div>

      {/* Preview modal */}
      {preview && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20 }} onClick={() => setPreview(null)}>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 18, padding: '24px', maxWidth: 420, width: '100%', animation: 'fadeIn 0.2s ease' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: 'var(--text)', fontFamily: 'var(--font-head)' }}>{preview.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text3)', fontFamily: 'monospace' }}>+{cleanPhone(preview.phone)}</p>
              </div>
              <button onClick={() => setPreview(null)} style={{ background: 'none', border: 'none', color: 'var(--text3)', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
            </div>
            <div style={{ background: '#DCF8C6', borderRadius: '2px 14px 14px 14px', padding: '14px 16px', fontSize: 14, color: '#111', lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word', marginBottom: 16 }}>
              {applyTemplate(msg, preview)}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a href={`https://wa.me/${cleanPhone(preview.phone)}?text=${encodeURIComponent(applyTemplate(msg, preview))}`} target="_blank" rel="noopener noreferrer" onClick={() => { setSent(s => ({ ...s, [preview._id]: true })); setPreview(null) }}
                style={{ flex: 1, background: 'var(--green)', color: '#fff', borderRadius: 10, padding: '10px 0', fontSize: 14, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'var(--font-head)' }}>
                <i className="ti ti-brand-whatsapp" style={{ fontSize: 18 }} />Open in WhatsApp
              </a>
              <button onClick={() => setPreview(null)} style={{ background: 'var(--bg3)', color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 16px', fontSize: 13, fontWeight: 600 }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
