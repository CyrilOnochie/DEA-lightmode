import { useState } from 'react'
import { motion } from 'framer-motion'
import { CHARACTERS } from '../data/characters'
const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }
const FLAG_S = {
  hard:       { border:'#DC2626', bg:'#FEF2F2', label:'HARD STOP',         sub:'this ends the journey here',                                accent:'#DC2626' },
  soft:       { border:'#D97706', bg:'#FFFBEB', label:'FRICTION',           sub:'slows them down, may cause drop-off',                       accent:'#D97706' },
  workaround: { border:'#2563EB', bg:'#EFF6FF', label:'WORKAROUND EXISTS',  sub:'a fallback route exists — but may not reach this person',    accent:'#2563EB' },
}

function FlagCard({ item }) {
  const s = FLAG_S[item.severity]
  return (
    <div style={{ borderLeft:`3px solid ${s.border}`, borderRadius:'0 8px 8px 0', background:s.bg, padding:'12px 14px', border:`1px solid ${s.border}44`, borderLeft:`3px solid ${s.border}` }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:6, marginBottom:5, flexWrap:'wrap' }}>
        <span style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.68rem', color:s.accent, letterSpacing:'0.1em' }}>{s.label}</span>
        <span style={{ fontFamily:F.body, fontSize:'0.7rem', color:'#9CA3AF' }}>— {s.sub}</span>
      </div>
      <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.88rem', color:'#0F172A', margin:'0 0 4px' }}>{item.cardLabel}</p>
      <p style={{ fontFamily:F.body, fontSize:'0.83rem', color:'#374151', margin:'0 0 8px', lineHeight:1.5 }}>{item.plainText}</p>
      <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.8rem', color:'#374151', margin:'0 0 2px' }}>{item.stat}</p>
      <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#9CA3AF', margin:0, fontStyle:'italic' }}>{item.source}</p>
    </div>
  )
}

export default function ExclusionPanel({ stepData, onProceedToNext, isAlreadyIncluded }) {
  const [clicked, setClicked] = useState(false)
  const confirmed = isAlreadyIncluded || clicked
  return (
    <div style={{ background:'white', minHeight:'100vh', overflowY:'auto' }}>
      <div style={{ background:'#F8FAFC', borderBottom:'1px solid #E2E8F0', padding:'16px 24px', display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ width:36, height:36, borderRadius:'50%', background:'#FFFBEB', border:'2px solid #D97706', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <div>
          <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.9rem', color:'#0F172A', margin:0 }}>Step {stepData.stepNumber} — {stepData.title}</p>
          <p style={{ fontFamily:F.body, fontSize:'0.78rem', color:'#6B7280', margin:0 }}>Who this step would affect</p>
        </div>
      </div>
      <div style={{ maxWidth:700, margin:'0 auto', padding:'36px 24px 80px' }}>
        <h1 style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.6rem,3.5vw,2.4rem)', color:'#0F172A', margin:'0 0 32px', letterSpacing:'-0.02em' }}>Who this step would affect</h1>
        {stepData.flags.map((flag, i) => {
          const p = CHARACTERS[flag.personaKey]
          if (!p) return null
          return (
            <div key={i} style={{ marginBottom:32, paddingBottom:32, borderBottom: i < stepData.flags.length-1 ? '1px solid #E2E8F0' : 'none' }}>
              <div style={{ display:'flex', gap:16, alignItems:'flex-start', marginBottom:16 }}>
                <div style={{ flexShrink:0, width:'clamp(90px,14vw,130px)', height:'clamp(180px,26vh,260px)' }}>
                  <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'contain', objectPosition:'bottom' }} />
                </div>
                <div>
                  <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'1.15rem', color:'#0F172A', margin:'0 0 2px' }}>{p.name}</p>
                  <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.85rem', color:'#4338CA', margin:'0 0 6px' }}>{p.age} · {p.persona}</p>
                  <p style={{ fontFamily:F.body, fontSize:'0.85rem', color:'#6B7280', lineHeight:1.5, margin:0 }}>{p.context}</p>
                </div>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:14 }}>
                {flag.items.map((item, j) => <FlagCard key={j} item={item} />)}
              </div>
              {p.represents && (
                <div style={{ padding:'12px 14px', background:'#EEF2FF', border:'1px solid #C7D2FE', borderRadius:10 }}>
                  <p style={{ fontFamily:F.body, fontWeight:700, fontSize:'0.7rem', color:'#4338CA', letterSpacing:'0.1em', textTransform:'uppercase', margin:'0 0 5px' }}>Who {p.name} represents</p>
                  <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.88rem', color:'#0F172A', margin:'0 0 3px', lineHeight:1.5 }}>{p.name} represents {p.represents.count} {p.represents.description}.</p>
                  <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#9CA3AF', margin:0, fontStyle:'italic' }}>{p.represents.source}</p>
                </div>
              )}
            </div>
          )
        })}
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:8 }}>
          {!confirmed ? (
            <motion.button onClick={() => setClicked(true)}
              animate={{ boxShadow:['0 0 0 0 rgba(67,56,202,0)','0 0 0 8px rgba(67,56,202,0.18)','0 0 0 0 rgba(67,56,202,0)'] }}
              transition={{ duration:2, repeat:Infinity }}
              whileHover={{ background:'#3730A3' }} whileTap={{ scale:0.97 }}
              style={{ width:'100%', padding:'14px', background:'#4338CA', color:'white', border:'none', borderRadius:8, fontFamily:F.display, fontWeight:600, fontSize:'0.95rem', cursor:'pointer' }}>
              Include all users in usability testing
            </motion.button>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <div style={{ padding:'14px', background:'#F0FDF4', border:'1px solid #86EFAC', borderRadius:8, textAlign:'center' }}>
                <span style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.9rem', color:'#059669', letterSpacing:'0.04em', textTransform:'uppercase' }}>✓ Users added to the usability panel</span>
              </div>
              <motion.button onClick={onProceedToNext} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
                animate={{ boxShadow:['0 0 0 0 rgba(67,56,202,0)','0 0 0 8px rgba(67,56,202,0.18)','0 0 0 0 rgba(67,56,202,0)'] }}
                transition={{ duration:2, repeat:Infinity, delay:0.4 }}
                whileHover={{ background:'#3730A3' }} whileTap={{ scale:0.97 }}
                style={{ width:'100%', padding:'14px', background:'#4338CA', color:'white', border:'none', borderRadius:8, fontFamily:F.display, fontWeight:600, fontSize:'0.95rem', cursor:'pointer' }}>
                Proceed to next step →
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
