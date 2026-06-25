import { useState } from 'react'
import { motion } from 'framer-motion'
const F = { display: "'Space Grotesk',sans-serif", body: "'Inter',sans-serif" }
const TASKS = {
  govuk: { platformName:'GOV.UK', headerBg:'#0b0c0c', accent:'#00703c', taskName:'Apply for Universal Credit', stat:'8.0 million', statCaption:'people were claiming Universal Credit in the UK as of July 2025 — the highest level since the benefit began in 2013', source:'DWP official statistics, reported July 2025' },
  nhs:   { platformName:'NHS App', headerBg:'#003087', accent:'#005EB8', taskName:'Register with a GP', stat:'60.7 million', statCaption:'patients are registered with a GP practice in England — close to the entire population', source:'NHS Digital, comparison with ONS Census 2021' },
}
export default function TaskSelect({ platform, onSelectTask, onBack }) {
  const [hov, setHov] = useState(false)
  const t = TASKS[platform]
  return (
    <div className="dot-grid" style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px' }}>
      <button onClick={onBack} style={{ position:'fixed', top:20, left:20, background:'white', border:'1px solid #E2E8F0', borderRadius:8, padding:'8px 16px', fontFamily:F.body, fontSize:'0.9rem', color:'#374151', cursor:'pointer' }}>← Back</button>
      <div style={{ maxWidth:460, width:'100%', textAlign:'center' }}>
        <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.78rem', color:'#4338CA', letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:12 }}>Select a task</p>
        <h1 style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.6rem,4vw,2.4rem)', color:'#0F172A', marginBottom:28, letterSpacing:'-0.02em' }}>One task. Real stakes.</h1>
        <motion.div onClick={onSelectTask} onHoverStart={()=>setHov(true)} onHoverEnd={()=>setHov(false)}
          animate={{ boxShadow: hov ? `0 0 0 2px ${t.accent}, 0 12px 32px rgba(0,0,0,0.1)` : '0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px #E2E8F0' }}
          style={{ background:'white', borderRadius:16, overflow:'hidden', cursor:'pointer', textAlign:'left' }}>
          <div style={{ background:t.headerBg, padding:'18px 24px', display:'flex', alignItems:'center', gap:12 }}>
            <svg width="24" height="19" viewBox="0 0 104 80" fill="white"><path d="M52 4 L36 32 L12 18 L18 46 L86 46 L92 18 L68 32 Z"/><rect x="14" y="50" width="76" height="10" rx="2"/><rect x="10" y="64" width="84" height="16" rx="3"/></svg>
            <span style={{ fontFamily:F.display, fontWeight:600, fontSize:'1rem', color:'white' }}>{t.platformName}</span>
          </div>
          <div style={{ padding:'24px' }}>
            <h2 style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.2rem,2.5vw,1.6rem)', color:'#0F172A', margin:'0 0 16px', lineHeight:1.2 }}>{t.taskName}</h2>
            <div style={{ padding:'16px', background:`${t.accent}0e`, border:`1px solid ${t.accent}33`, borderRadius:10, marginBottom:16 }}>
              <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.6rem,3.5vw,2rem)', color:t.accent, margin:'0 0 4px' }}>{t.stat}</p>
              <p style={{ fontFamily:F.body, fontSize:'0.85rem', color:'#374151', margin:'0 0 6px', lineHeight:1.5 }}>{t.statCaption}</p>
              <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#9CA3AF', margin:0, fontStyle:'italic' }}>{t.source}</p>
            </div>
            <motion.p animate={{ color: hov ? t.accent : '#9CA3AF' }} style={{ fontFamily:F.display, fontWeight:600, fontSize:'0.88rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>Enter →</motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
