import { motion } from 'framer-motion'

const F = { display: "'Space Grotesk',sans-serif", body: "'Inter',sans-serif" }

export default function Landing({ onGetStarted }) {
  return (
    <div className="dot-grid" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(248,250,252,0.6) 0%, rgba(248,250,252,0) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', maxWidth: 600, width: '100%', textAlign: 'center' }}>
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: F.body, fontWeight: 600, fontSize: '0.78rem', color: '#4338CA', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
          Digital Exclusion Audit
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ fontFamily: F.display, fontWeight: 700, fontSize: 'clamp(2.4rem,7vw,4.2rem)', color: '#0F172A', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 6 }}>
          Digital Exclusion
        </motion.h1>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          style={{ fontFamily: F.display, fontWeight: 700, fontSize: 'clamp(2.4rem,7vw,4.2rem)', color: '#4338CA', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 28 }}>
          Audit
        </motion.h1>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}
          style={{ width: 48, height: 3, background: '#4338CA', borderRadius: 2, margin: '0 auto 24px' }} />

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ fontFamily: F.body, fontWeight: 400, fontSize: 'clamp(1rem,2vw,1.15rem)', color: '#374151', lineHeight: 1.65, marginBottom: 14 }}>
          A pre-usability audit tool that identifies who a digital service will exclude — and exactly where, and why — before usability testing begins.
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
          style={{ fontFamily: F.body, fontWeight: 400, fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.65, marginBottom: 40 }}>
          Accessibility audits, usability testing, and equality assessments each answer part of the question. None test whether one specific person can actually complete this task. This does.
        </motion.p>

        <motion.button onClick={onGetStarted}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          animate={{ boxShadow: ['0 0 0 0 rgba(67,56,202,0)', '0 0 0 10px rgba(67,56,202,0.18)', '0 0 0 0 rgba(67,56,202,0)'] }}
          transition={{ boxShadow: { delay: 1, duration: 2, repeat: Infinity }, opacity: { delay: 0.7 }, y: { delay: 0.7 } }}
          whileHover={{ background: '#3730A3' }} whileTap={{ scale: 0.97 }}
          style={{ padding: '14px 44px', background: '#4338CA', color: 'white', border: 'none', borderRadius: 8, fontFamily: F.display, fontWeight: 600, fontSize: '1rem', letterSpacing: '0.02em', cursor: 'pointer' }}>
          Get Started →
        </motion.button>

        <p style={{ marginTop: 48, fontFamily: F.body, fontSize: '0.7rem', color: '#CBD5E1', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
          MA Creative Technology · University of Salford · 2026
        </p>
      </div>
    </div>
  )
}
