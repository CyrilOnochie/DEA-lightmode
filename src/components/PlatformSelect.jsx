import { useState } from 'react'
import { motion } from 'framer-motion'

const F = { display: "'Space Grotesk',sans-serif", body: "'Inter',sans-serif" }

function CrownSVG() {
  return <svg width="40" height="32" viewBox="0 0 104 80" fill="white"><path d="M52 4 L36 32 L12 18 L18 46 L86 46 L92 18 L68 32 Z"/><rect x="14" y="50" width="76" height="10" rx="2"/><rect x="10" y="64" width="84" height="16" rx="3"/></svg>
}
function NhsSVG() {
  return <svg width="36" height="36" viewBox="0 0 60 60" fill="white"><rect x="20" y="0" width="20" height="60" rx="3"/><rect x="0" y="20" width="60" height="20" rx="3"/></svg>
}

const PLATFORMS = [
  { key:'govuk', name:'GOV.UK', description:"The UK government's digital service for benefits, welfare and public services", headerBg:'#0b0c0c', accent:'#00703c', task:'Apply for Universal Credit' },
  { key:'nhs', name:'NHS App', description:'The NHS digital platform for accessing health services and managing care', headerBg:'#003087', accent:'#005EB8', task:'Register with a GP' },
]

export default function PlatformSelect({ onSelect, onBack }) {
  const [hov, setHov] = useState(null)
  return (
    <div className="dot-grid" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <button onClick={onBack} style={{ position: 'fixed', top: 20, left: 20, background: 'white', border: '1px solid #E2E8F0', borderRadius: 8, padding: '8px 16px', fontFamily: F.body, fontSize: '0.9rem', color: '#374151', cursor: 'pointer' }}>← Back</button>
      <div style={{ maxWidth: 860, width: '100%', textAlign: 'center' }}>
        <p style={{ fontFamily: F.body, fontWeight: 600, fontSize: '0.78rem', color: '#4338CA', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 12 }}>Digital Exclusion Audit</p>
        <h1 style={{ fontFamily: F.display, fontWeight: 700, fontSize: 'clamp(1.8rem,4.5vw,3rem)', color: '#0F172A', marginBottom: 8, letterSpacing: '-0.02em' }}>Choose a platform to audit.</h1>
        <p style={{ fontFamily: F.body, fontSize: '1rem', color: '#6B7280', marginBottom: 40 }}>Both platforms are open. The barriers inside are different.</p>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          {PLATFORMS.map((p, i) => (
            <motion.div key={p.key}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              onClick={() => onSelect(p.key)}
              onHoverStart={() => setHov(p.key)} onHoverEnd={() => setHov(null)}
              animate={{ boxShadow: hov === p.key ? `0 0 0 2px ${p.accent}, 0 12px 32px rgba(0,0,0,0.1)` : '0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px #E2E8F0' }}
              style={{ flex: '1 1 280px', maxWidth: 380, background: 'white', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', textAlign: 'left' }}>
              <div style={{ background: p.headerBg, padding: '24px 24px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {p.key === 'govuk' ? <CrownSVG /> : <NhsSVG />}
                <p style={{ fontFamily: F.display, fontWeight: 700, fontSize: '1.7rem', color: 'white', margin: 0 }}>{p.name}</p>
              </div>
              <div style={{ padding: '18px 24px 20px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: `${p.accent}18`, border: `1px solid ${p.accent}44`, borderRadius: 9999, marginBottom: 10 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: p.accent }} />
                  <span style={{ fontFamily: F.body, fontWeight: 600, fontSize: '0.78rem', color: p.accent }}>{p.task}</span>
                </div>
                <p style={{ fontFamily: F.body, fontSize: '0.9rem', color: '#6B7280', lineHeight: 1.6, marginBottom: 14 }}>{p.description}</p>
                <motion.p animate={{ color: hov === p.key ? p.accent : '#9CA3AF' }} style={{ fontFamily: F.display, fontWeight: 600, fontSize: '0.88rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Enter →</motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
