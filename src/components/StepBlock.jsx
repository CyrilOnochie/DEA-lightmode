import { motion, AnimatePresence } from 'framer-motion'
import GovUkMockup from './GovUkMockup'
import { CHARACTERS } from '../data/characters'

const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }
const DAN = { name:'Dan', age:35, label:'Tech savvy British white male · Ideal user', image:'/assets/dan.png' }

// Flat icon placeholders — clean, on coloured square chips
function ReqChip({ icon, caption }) {
  const bgMap = { email:'#EEF2FF', mobile:'#F0FDF4', passport:'#F5F3FF', facescan:'#FFF7ED', nicard:'#EFF6FF', bank:'#F0FDF4', housing:'#FDF4FF', declaration:'#EEF2FF', interview:'#F0FDF4' }
  const colMap = { email:'#4338CA', mobile:'#059669', passport:'#7C3AED', facescan:'#EA580C', nicard:'#2563EB', bank:'#059669', housing:'#9333EA', declaration:'#4338CA', interview:'#059669' }
  const labelMap = { email:'@', mobile:'📱', passport:'🪪', facescan:'📷', nicard:'🔢', bank:'🏦', housing:'🏠', declaration:'📋', interview:'👥' }
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8, maxWidth:120 }}>
      <div style={{ width:64, height:64, borderRadius:14, background:bgMap[icon]||'#EEF2FF', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, border:`1px solid ${colMap[icon]||'#4338CA'}22` }}>
        {labelMap[icon]||'•'}
      </div>
      <p style={{ fontFamily:F.body, fontSize:'0.82rem', color:'#374151', textAlign:'center', margin:0, lineHeight:1.4 }}>{caption}</p>
    </div>
  )
}

function SmallChip({ icon }) {
  const bgMap = { email:'#EEF2FF', mobile:'#F0FDF4', passport:'#F5F3FF', facescan:'#FFF7ED', nicard:'#EFF6FF', bank:'#F0FDF4', housing:'#FDF4FF', declaration:'#EEF2FF', interview:'#F0FDF4' }
  const labelMap = { email:'@', mobile:'📱', passport:'🪪', facescan:'📷', nicard:'🔢', bank:'🏦', housing:'🏠', declaration:'📋', interview:'👥' }
  return <div style={{ width:36, height:36, borderRadius:8, background:bgMap[icon]||'#EEF2FF', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{labelMap[icon]||'•'}</div>
}

export default function StepBlock({ stepData, isActive, isCompleted, status, frozenPersonas, onProceed, onIncludeRetro }) {
  const flaggedCount = frozenPersonas.length
  return (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'clamp(20px,3vw,40px) clamp(16px,4vw,40px)' }}>
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div key="active" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
            style={{ display:'flex', gap:'clamp(16px,3vw,48px)', alignItems:'flex-start' }}>
            {/* Dan */}
            <div style={{ flexShrink:0, width:'clamp(110px,15vw,170px)', display:'flex', flexDirection:'column', alignItems:'center' }}>
              <motion.div initial={{ opacity:0, scale:0.9, y:16 }} animate={{ opacity:1, scale:1, y:0 }} transition={{ duration:0.7, delay:0.1 }}
                style={{ width:'100%', height:'clamp(280px,44vh,480px)' }}>
                <img src={DAN.image} alt="Dan" style={{ width:'100%', height:'100%', objectFit:'contain', objectPosition:'bottom center' }} onError={e=>e.target.style.visibility='hidden'} />
              </motion.div>
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
                style={{ textAlign:'center', marginTop:8, padding:'10px 12px', background:'#EEF2FF', borderRadius:10, border:'1px solid #C7D2FE' }}>
                <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.92rem', color:'#0F172A', margin:'0 0 2px' }}>{DAN.name} · {DAN.age}</p>
                <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#4338CA', margin:0, lineHeight:1.4 }}>{DAN.label}</p>
              </motion.div>
            </div>
            {/* Content */}
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                <span style={{ background:'#4338CA', color:'white', fontFamily:F.body, fontWeight:600, fontSize:'0.7rem', padding:'3px 10px', borderRadius:9999, letterSpacing:'0.06em', textTransform:'uppercase' }}>Step {stepData.stepNumber} of {stepData.totalSteps}</span>
                <span style={{ fontFamily:F.body, fontSize:'0.7rem', color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.1em' }}>{stepData.platform}</span>
              </div>
              <h1 style={{ fontFamily:F.display, fontWeight:700, fontSize:'clamp(1.8rem,3.8vw,2.8rem)', color:'#0F172A', margin:'0 0 20px', letterSpacing:'-0.02em', lineHeight:1.15 }}>{stepData.title}</h1>
              <div style={{ marginBottom:24 }}><GovUkMockup stepNumber={stepData.stepNumber} /></div>
              <div style={{ padding:'18px 20px', background:'white', border:'1px solid #E2E8F0', borderRadius:12, marginBottom:24 }}>
                <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.72rem', color:'#9CA3AF', letterSpacing:'0.14em', textTransform:'uppercase', margin:'0 0 16px' }}>What this step asks for</p>
                <div style={{ display:'flex', gap:'clamp(16px,3vw,32px)', flexWrap:'wrap', justifyContent:'center' }}>
                  {stepData.requirements.map(r => <ReqChip key={r.id} icon={r.icon} caption={r.caption} />)}
                </div>
              </div>
              <motion.button onClick={onProceed}
                animate={{ boxShadow:['0 0 0 0 rgba(67,56,202,0)','0 0 0 10px rgba(67,56,202,0.2)','0 0 0 0 rgba(67,56,202,0)'] }}
                transition={{ duration:2, repeat:Infinity, delay:0.5 }}
                whileHover={{ background:'#3730A3' }} whileTap={{ scale:0.97 }}
                style={{ padding:'13px 44px', background:'#4338CA', color:'white', border:'none', borderRadius:8, fontFamily:F.display, fontWeight:600, fontSize:'1rem', cursor:'pointer' }}>
                Proceed to next step →
              </motion.button>
            </div>
          </motion.div>
        )}
        {isCompleted && (
          <motion.div key="completed" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.4 }}
            style={{ background:'white', border:'1px solid #E2E8F0', borderRadius:14, padding:'20px 24px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom: flaggedCount > 0 ? 16 : 0 }}>
              <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.72rem', color:'#9CA3AF', letterSpacing:'0.14em', textTransform:'uppercase', margin:0 }}>Step {stepData.stepNumber} — {stepData.title}</p>
              {status==='included' && <div style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'5px 12px', background:'#F0FDF4', border:'1px solid #86EFAC', borderRadius:9999 }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5L4 8L9.5 2.5" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.7rem', color:'#059669', letterSpacing:'0.06em', textTransform:'uppercase' }}>Selected for usability testing</span>
              </div>}
              {status==='skipped' && <button onClick={onIncludeRetro} style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'5px 12px', background:'#FFFBEB', border:'1px solid #FCD34D', borderRadius:9999, cursor:'pointer' }}>
                <span style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.7rem', color:'#D97706', letterSpacing:'0.06em', textTransform:'uppercase' }}>Include users in usability testing →</span>
              </button>}
            </div>
            {flaggedCount > 0 && (
              <div style={{ display:'flex', gap:'clamp(20px,4vw,56px)', alignItems:'flex-start' }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', gap:'clamp(10px,2vw,20px)', flexWrap:'wrap', marginBottom:8, alignItems:'center' }}>
                    {stepData.requirements.map(r => <SmallChip key={r.id} icon={r.icon} />)}
                    <p style={{ fontFamily:F.body, fontWeight:500, fontSize:'0.82rem', color:'#9CA3AF', margin:0 }}>— created exclusion for <strong style={{ color:'#374151' }}>{flaggedCount} user {flaggedCount===1?'group':'groups'}</strong></p>
                  </div>
                  <div style={{ display:'flex', gap:'clamp(12px,2vw,24px)', flexWrap:'wrap' }}>
                    {frozenPersonas.map(key => {
                      const p = CHARACTERS[key]
                      if (!p) return null
                      return (
                        <div key={key} style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                          <div style={{ width:'clamp(55px,8vw,80px)', height:'clamp(110px,16vh,180px)', flexShrink:0 }}>
                            <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'contain', objectPosition:'bottom' }} />
                          </div>
                          <div style={{ paddingTop:4 }}>
                            <p style={{ fontFamily:F.display, fontWeight:700, fontSize:'0.88rem', color:'#0F172A', margin:'0 0 2px' }}>{p.name}</p>
                            <p style={{ fontFamily:F.body, fontSize:'0.72rem', color:'#4338CA', fontWeight:600, margin:'0 0 6px' }}>{p.age} · {p.persona}</p>
                            {p.represents && <div style={{ padding:'7px 10px', background:'#EEF2FF', border:'1px solid #C7D2FE', borderRadius:8 }}>
                              <p style={{ fontFamily:F.body, fontWeight:600, fontSize:'0.72rem', color:'#4338CA', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 3px' }}>Represents</p>
                              <p style={{ fontFamily:F.body, fontSize:'0.75rem', color:'#374151', margin:'0 0 2px', lineHeight:1.4 }}>{p.represents.count} {p.represents.description.slice(0,60)}...</p>
                              <p style={{ fontFamily:F.body, fontSize:'0.65rem', color:'#9CA3AF', margin:0, fontStyle:'italic' }}>{p.represents.source}</p>
                            </div>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
