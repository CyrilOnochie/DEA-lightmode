import { motion } from 'framer-motion'
import { CHARACTERS } from '../data/characters'
const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }

export default function ExclusionOverlay({ stepData, onReview, onSkip }) {
  const keys = [...new Set(stepData.flags.map(f => f.personaKey))]
  const personas = keys.map(k => CHARACTERS[k]).filter(Boolean)
  const STAGGER = 0.38
  const CTA_DELAY = 0.7 + personas.length * STAGGER + 0.2
  const avatarH = personas.length <= 2 ? 'clamp(220px,38vh,400px)' : 'clamp(170px,28vh,300px)'
  const avatarW = personas.length <= 2 ? 'clamp(120px,16vw,180px)' : 'clamp(90px,12vw,150px)'

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:'fixed', inset:0, zIndex:80, background:'rgba(248,250,252,0.95)', backdropFilter:'blur(6px)', display:'flex', flexDirection:'column', alignItems:'center', paddingTop:24, paddingBottom:40, overflowY:'auto' }}>

      {/* Warning banner */}
      <motion.div initial={{ y:-50, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay:0.1, duration:0.45 }}
        style={{ background:'white', border:'1px solid #E2E8F0', borderTop:`3px solid #D97706`, borderRadius:14, padding:'16px 24px', textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.08)', maxWidth:320, width:'90%', flexShrink:0 }}>
        <motion.div animate={{ boxShadow:['0 0 0 0 rgba(217,119,6,0)','0 0 0 10px rgba(217,119,6,0.15)','0 0 0 0 rgba(217,119,6,0)'] }} transition={{ duration:2, repeat:Infinity }}
          style={{ width:42, height:42, borderRadius:'50%', background:'#FFFBEB', border:'2px solid #D97706', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 10px' }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </motion.div>
        <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'1.1rem', color:'#0F172A', margin:'0 0 4px' }}>Exclusion detected</p>
        <p style={{ fontFamily:F.body, fontSize:'0.85rem', color:'#6B7280', margin:0 }}>{keys.length} user {keys.length===1?'group':'groups'} would be excluded at this step.</p>
      </motion.div>

      {/* Avatars — float on light background */}
      <div style={{ display:'flex', gap:'clamp(16px,4vw,48px)', alignItems:'flex-end', justifyContent:'center', marginTop:20, flexWrap:'wrap', flex:1, paddingBottom:8 }}>
        {personas.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.6+i*STAGGER, duration:0.65 }}
            style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
            <div style={{ width:avatarW, height:avatarH }}>
              <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'contain', objectPosition:'bottom center' }} />
            </div>
            <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1rem,1.8vw,1.3rem)', color:'#0F172A', margin:0 }}>{p.name}</p>
            <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.8rem', color:'#4338CA', margin:0 }}>{p.age} · {p.persona}</p>
          </motion.div>
        ))}
      </div>

      {/* CTAs */}
      <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ delay:CTA_DELAY }}
        style={{ display:'flex', flexDirection:'column', gap:10, width:'90%', maxWidth:320, marginTop:16, flexShrink:0 }}>
        <motion.button onClick={onReview}
          initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:CTA_DELAY }}
          whileHover={{ background:'#3730A3' }} whileTap={{ scale:0.97 }}
          className="pulse-btn"
          style={{ padding:'13px 20px', background:'#4338CA', color:'white', border:'none', borderRadius:8, fontFamily:F.display, fontWeight:600, fontSize:'0.9rem', letterSpacing:'0.02em', cursor:'pointer' }}>
          Review exclusion
        </motion.button>
        <motion.button onClick={onSkip}
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:CTA_DELAY + 0.1 }}
          style={{ padding:'11px 20px', background:'white', color:'#6B7280', border:'1px solid #E2E8F0', borderRadius:8, fontFamily:F.body, fontWeight:500, fontSize:'0.9rem', cursor:'pointer' }}>
          Skip and proceed
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
