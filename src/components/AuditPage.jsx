import { useState, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import ProgressBar from './ProgressBar'
import StepBlock from './StepBlock'
import ExclusionOverlay from './ExclusionOverlay'
import { STEP1 } from '../data/step1'
import { STEP2 } from '../data/step2'
import { STEP3 } from '../data/step3'
import { STEP4 } from '../data/step4'

const STEPS = [STEP1, STEP2, STEP3, STEP4].map(s => ({ ...s, totalSteps:4 }))
const FROZEN_AT_STEP = { 0:['jack','tosin'], 1:['sam','tosin','jane'], 2:['sam','tosin','jane'], 3:['tosin','jane'] }

export default function AuditPage({ onComplete, onOpenExclusionDetail }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [stepStatuses, setStepStatuses] = useState({})
  const [showOverlay, setShowOverlay] = useState(false)
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const stepRefs = [useRef(), useRef(), useRef(), useRef()]

  const scrollToStep = idx => setTimeout(() => stepRefs[idx]?.current?.scrollIntoView({ behavior:'smooth', block:'start' }), 150)

  const advanceStep = status => {
    const idx = currentStep
    setStepStatuses(prev => ({ ...prev, [idx]:status }))
    setCompletedSteps(prev => new Set(prev).add(idx))
    setShowOverlay(false)
    if (idx === STEPS.length - 1) { setTimeout(() => onComplete(), 300) }
    else { setCurrentStep(idx+1); scrollToStep(idx+1) }
  }

  const handleProceed = () => {
    if (STEPS[currentStep].flags.length > 0) setShowOverlay(true)
    else advanceStep('clean')
  }

  return (
    <div style={{ background:'#F8FAFC', minHeight:'100vh' }}>
      <ProgressBar currentStep={currentStep} completedSteps={completedSteps} />
      <div className="dot-grid" style={{ minHeight:'calc(100vh - 64px)' }}>
        {STEPS.map((stepData, i) => {
          if (i > currentStep && !completedSteps.has(i)) return null
          return (
            <div key={i} ref={stepRefs[i]} style={{ borderTop: i > 0 ? '1px solid #E2E8F0' : 'none' }}>
              <StepBlock stepData={stepData} isActive={i===currentStep} isCompleted={completedSteps.has(i)}
                status={stepStatuses[i]??null} frozenPersonas={FROZEN_AT_STEP[i]||[]}
                onProceed={i===currentStep ? handleProceed : null}
                onIncludeRetro={completedSteps.has(i) && stepStatuses[i]==='skipped' ? () => onOpenExclusionDetail(i, () => setStepStatuses(prev=>({...prev,[i]:'included'}))) : null} />
            </div>
          )
        })}
      </div>
      <AnimatePresence>
        {showOverlay && (
          <ExclusionOverlay stepData={STEPS[currentStep]} flagCount={STEPS[currentStep].flags.length}
            onReview={() => { setShowOverlay(false); onOpenExclusionDetail(currentStep, () => advanceStep('included')) }}
            onSkip={() => advanceStep('skipped')} />
        )}
      </AnimatePresence>
    </div>
  )
}
