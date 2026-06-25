import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { REPORT } from '../data/reportData'
const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }
const SC = { 'clean':{bg:'#F0FDF4',border:'#86EFAC',text:'#059669',label:'Clean'}, 'friction':{bg:'#FFFBEB',border:'#FCD34D',text:'#D97706',label:'Friction'}, 'hard-stop':{bg:'#FEF2F2',border:'#FCA5A5',text:'#DC2626',label:'Hard stop'}, 'workaround':{bg:'#EFF6FF',border:'#93C5FD',text:'#2563EB',label:'Workaround'}, 'not-reached':{bg:'#F1F5F9',border:'#E2E8F0',text:'#9CA3AF',label:'Not reached'} }
const FS = { hard:{border:'#DC2626',bg:'#FEF2F2',accent:'#DC2626',label:'HARD STOP',sub:'this ends the journey here'}, soft:{border:'#D97706',bg:'#FFFBEB',accent:'#D97706',label:'FRICTION',sub:'slows them down, may cause drop-off'}, workaround:{border:'#2563EB',bg:'#EFF6FF',accent:'#2563EB',label:'WORKAROUND EXISTS',sub:'a fallback route exists — but may not reach this person'} }

function StepDot({ status }) {
  const s = SC[status]
  return <div style={{ width:36, height:36, borderRadius:8, background:s.bg, border:`1.5px solid ${s.border}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
    <span style={{ fontSize:'0.72rem', fontWeight:700, color:s.text }}>{status==='hard-stop'?'✕':status==='friction'?'△':status==='workaround'?'↗':status==='clean'?'✓':'—'}</span>
  </div>
}

export default function ReportScreen({ onRestart }) {
  const [show, setShow] = useState(false)
  useEffect(() => { const t = setTimeout(() => setShow(true), 2000); return () => clearTimeout(t) }, [])

  return (
    <div style={{ background:'#F8FAFC', minHeight:'100vh' }}>
      <div style={{ background:'white', borderBottom:'1px solid #E2E8F0', padding:'14px 32px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:50 }}>
        <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.82rem', color:'#4338CA', letterSpacing:'0.1em', textTransform:'uppercase', margin:0 }}>Digital Exclusion Audit</p>
        <p style={{ fontFamily:F.body, fontSize:'0.78rem', color:'#9CA3AF', margin:0 }}>GOV.UK · Apply for Universal Credit</p>
      </div>

      {!show ? (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'80vh', gap:20 }}>
          <motion.div animate={{ rotate:360 }} transition={{ duration:1, repeat:Infinity, ease:'linear' }}
            style={{ width:40, height:40, border:'3px solid #E2E8F0', borderTop:'3px solid #4338CA', borderRadius:'50%' }} />
          <p style={{ fontFamily:F.body, fontSize:'0.95rem', color:'#6B7280' }}>Generating audit report...</p>
        </div>
      ) : (
        <div className="dot-grid">
          <div style={{ maxWidth:920, margin:'0 auto', padding:'48px 32px 80px' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'5px 12px', background:'#F0FDF4', border:'1px solid #86EFAC', borderRadius:9999, marginBottom:18 }}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 6L4.5 8.5L10 3" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.75rem', color:'#059669' }}>Audit complete — 4 steps reviewed</span>
            </div>
            <h1 style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.8rem,4vw,2.8rem)', color:'#0F172A', margin:'0 0 12px', letterSpacing:'-0.02em', lineHeight:1.15 }}>These are the people your usability testing is missing.</h1>
            <p style={{ fontFamily:F.body, fontSize:'1rem', color:'#6B7280', margin:'0 0 6px', lineHeight:1.65 }}>The default user completed all 4 steps without a single flag. Each profile below represents a documented pattern of exclusion.</p>
            <p style={{ fontFamily:F.body, fontSize:'0.88rem', color:'#9CA3AF', margin:'0 0 36px', fontStyle:'italic' }}>Below is where to find them, and what to ask them to do.</p>

            {/* Legend */}
            <div style={{ display:'flex', gap:16, flexWrap:'wrap', padding:'12px 16px', background:'white', border:'1px solid #E2E8F0', borderRadius:10, marginBottom:32 }}>
              {Object.entries(SC).map(([k,v]) => (
                <div key={k} style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <div style={{ width:10, height:10, borderRadius:'50%', background:v.text, opacity:k==='not-reached'?0.35:1 }} />
                  <span style={{ fontFamily:F.body, fontSize:'0.75rem', color:'#6B7280' }}>{v.label}</span>
                </div>
              ))}
            </div>

            {/* Persona cards */}
            <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
              {REPORT.personas.map((p, pi) => (
                <motion.div key={p.key} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:pi*0.1 }}
                  style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:16, overflow:'hidden' }}>
                  {/* Header */}
                  <div style={{ display:'flex', gap:0, borderBottom:'1px solid #E2E8F0' }}>
                    <div style={{ flexShrink:0, width:110, background:'#F8FAFC', borderRight:'1px solid #E2E8F0', display:'flex', alignItems:'flex-end', justifyContent:'center', overflow:'hidden', padding:'0 8px' }}>
                      <img src={p.image} alt={p.name} style={{ width:'100%', height:160, objectFit:'contain', objectPosition:'bottom' }} />
                    </div>
                    <div style={{ flex:1, padding:'20px' }}>
                      <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'1.25rem', color:'#0F172A', margin:'0 0 2px' }}>{p.name}</p>
                      <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.85rem', color:'#4338CA', margin:'0 0 12px' }}>{p.age} · {p.persona}</p>
                      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                        {p.stepOutcomes.map(({ step, status }) => (
                          <div key={step} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                            <StepDot status={status} />
                            <span style={{ fontFamily:F.body, fontSize:'0.58rem', color:'#9CA3AF' }}>S{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Flags */}
                  <div style={{ padding:'16px 20px', borderBottom:'1px solid #E2E8F0', display:'flex', flexDirection:'column', gap:10 }}>
                    <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.68rem', color:'#9CA3AF', letterSpacing:'0.12em', textTransform:'uppercase', margin:'0 0 4px' }}>Exclusion points</p>
                    {p.flags.map((f, fi) => {
                      const s = FS[f.severity]
                      return (
                        <div key={fi} style={{ borderLeft:`3px solid ${s.border}`, background:s.bg, padding:'10px 12px', borderRadius:'0 8px 8px 0', border:`1px solid ${s.border}44`, borderLeft:`3px solid ${s.border}` }}>
                          <div style={{ display:'flex', alignItems:'baseline', gap:6, marginBottom:4, flexWrap:'wrap' }}>
                            <span style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.66rem', color:s.accent, letterSpacing:'0.08em' }}>S{f.step} · {s.label}</span>
                            <span style={{ fontFamily:F.body, fontSize:'0.68rem', color:'#9CA3AF' }}>— {s.sub}</span>
                          </div>
                          <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.85rem', color:'#0F172A', margin:'0 0 3px' }}>{f.label}</p>
                          <p style={{ fontFamily:F.body, fontSize:'0.8rem', color:'#374151', margin:0, lineHeight:1.5 }}>{f.detail}</p>
                        </div>
                      )
                    })}
                  </div>
                  {/* Represents */}
                  <div style={{ padding:'14px 20px', background:'#EEF2FF', borderBottom:'1px solid #E2E8F0' }}>
                    <p style={{ fontFamily:F.body, fontWeight:700, fontSize:'0.68rem', color:'#4338CA', letterSpacing:'0.1em', textTransform:'uppercase', margin:'0 0 4px' }}>Who {p.name} represents</p>
                    <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.88rem', color:'#0F172A', margin:'0 0 2px', lineHeight:1.5 }}>{p.population.stat}</p>
                    <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#9CA3AF', margin:0, fontStyle:'italic' }}>{p.population.source}</p>
                  </div>
                  {/* Recruitment */}
                  <div style={{ padding:'14px 20px' }}>
                    <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.68rem', color:'#9CA3AF', letterSpacing:'0.12em', textTransform:'uppercase', margin:'0 0 6px' }}>How to reach people like {p.name}</p>
                    <p style={{ fontFamily:F.body, fontSize:'0.85rem', color:'#6B7280', margin:'0 0 10px', lineHeight:1.55 }}>{p.recruitment.summary}</p>
                    {p.recruitment.contacts.map((c, ci) => (
                      <div key={ci} style={{ display:'flex', gap:8, alignItems:'flex-start', marginBottom:6 }}>
                        <span style={{ color:'#4338CA', fontWeight:700, flexShrink:0 }}>→</span>
                        <div>
                          <p style={{ fontFamily:F.display, fontWeight:600, fontSize:'0.83rem', color:'#0F172A', margin:'0 0 1px' }}>{c.org}</p>
                          <p style={{ fontFamily:F.body, fontSize:'0.78rem', color:'#6B7280', margin:0 }}>{c.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Final CTA */}
            <div style={{ marginTop:44, padding:'28px 32px', background:'white', border:`2px solid #4338CA`, borderRadius:16 }}>
              <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'1.3rem', color:'#0F172A', margin:'0 0 10px' }}>Include these users in your next usability test.</p>
              <p style={{ fontFamily:F.body, fontSize:'0.95rem', color:'#6B7280', margin:'0 0 20px', lineHeight:1.6 }}>The contacts above are real organisations working with these communities. Each can help you recruit participants the platform wasn't tested with before it went live.</p>
              <motion.button onClick={onRestart}
                animate={{ boxShadow:['0 0 0 0 rgba(67,56,202,0)','0 0 0 8px rgba(67,56,202,0.18)','0 0 0 0 rgba(67,56,202,0)'] }}
                transition={{ duration:2, repeat:Infinity }}
                whileHover={{ background:'#3730A3' }}
                style={{ padding:'12px 32px', background:'#4338CA', color:'white', border:'none', borderRadius:8, fontFamily:F.display, fontWeight:600, fontSize:'0.95rem', cursor:'pointer' }}>
                Run another audit →
              </motion.button>
            </div>
            <p style={{ fontFamily:F.body, fontSize:'0.7rem', color:'#CBD5E1', textAlign:'center', marginTop:40 }}>MA Creative Technology · University of Salford · 2026</p>
          </div>
        </div>
      )}
    </div>
  )
}
