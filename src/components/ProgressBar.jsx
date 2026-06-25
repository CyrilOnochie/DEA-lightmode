import { motion } from 'framer-motion'
const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }
const LABELS = ['Create account','Verify identity','Complete to-do list','Submit & interview']
export default function ProgressBar({ currentStep, completedSteps }) {
  return (
    <div style={{ position:'sticky', top:0, zIndex:50, background:'rgba(255,255,255,0.95)', backdropFilter:'blur(8px)', borderBottom:'1px solid #E2E8F0', padding:'0 24px' }}>
      <div style={{ maxWidth:700, margin:'0 auto', display:'flex', alignItems:'center', height:64 }}>
        {LABELS.map((label, i) => {
          const done = completedSteps.has(i)
          const active = i === currentStep && !done
          return (
            <div key={i} style={{ display:'flex', alignItems:'center', flex: i < LABELS.length-1 ? 1 : 'none' }}>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, flexShrink:0 }}>
                <motion.div animate={{ background: done ? '#059669' : active ? '#4338CA' : '#F1F5F9', borderColor: done ? '#059669' : active ? '#4338CA' : '#E2E8F0' }}
                  style={{ width:28, height:28, borderRadius:'50%', border:'2px solid', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  {done ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6L4.5 8.5L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <span style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.68rem', color: active ? 'white' : '#9CA3AF' }}>{i+1}</span>}
                </motion.div>
                <span style={{ fontFamily:F.body, fontSize:'0.6rem', fontWeight: active ? 600 : 400, color: done ? '#059669' : active ? '#4338CA' : '#9CA3AF', whiteSpace:'nowrap' }}>{label}</span>
              </div>
              {i < LABELS.length-1 && (
                <div style={{ flex:1, height:2, margin:'0 6px', marginBottom:18, position:'relative', background:'#E2E8F0', overflow:'hidden' }}>
                  <motion.div animate={{ scaleX: done ? 1 : 0 }} transition={{ duration:0.6 }} style={{ position:'absolute', inset:0, background:'#059669', transformOrigin:'left' }} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
