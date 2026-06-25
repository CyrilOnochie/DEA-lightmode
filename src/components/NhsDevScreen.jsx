import { motion } from 'framer-motion'
const F = { display:"'Space Grotesk',sans-serif", body:"'Inter',sans-serif" }
export default function NhsDevScreen({ onBack }) {
  return (
    <div className="dot-grid" style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:40 }}>
      <div style={{ maxWidth:440, textAlign:'center' }}>
        <div style={{ width:56, height:56, borderRadius:'50%', background:'#EFF6FF', border:'2px solid #93C5FD', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <h1 style={{ fontFamily:F.display, fontWeight:700, fontSize:'2rem', color:'#0F172A', margin:'0 0 12px' }}>Still in development</h1>
        <p style={{ fontFamily:F.body, fontSize:'1rem', color:'#6B7280', lineHeight:1.6, marginBottom:28 }}>The NHS App audit follows the same methodology. It isn't built yet — check back soon.</p>
        <button onClick={onBack} style={{ padding:'12px 28px', background:'white', border:'1px solid #E2E8F0', borderRadius:8, fontFamily:F.body, fontSize:'0.95rem', color:'#374151', cursor:'pointer' }}>← Choose a different platform</button>
      </div>
    </div>
  )
}
