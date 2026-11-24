import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Wind } from 'lucide-react';

export default function BreathingWidget() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('Inhale'); // Inhale (4s), Hold (7s), Exhale (8s)
  const [countdown, setCountdown] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  useEffect(() => {
    let timer = null;
    if (isActive) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // Switch phase
            if (phase === 'Inhale') {
              setPhase('Hold');
              return 7;
            } else if (phase === 'Hold') {
              setPhase('Exhale');
              return 8;
            } else {
              setPhase('Inhale');
              setCompletedCycles((c) => c + 1);
              return 4;
            }
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleReset = () => {
    setIsActive(false);
    setPhase('Inhale');
    setCountdown(4);
    setCompletedCycles(0);
  };

  const getPhaseColor = () => {
    if (phase === 'Inhale') return '#4299E1'; // Soft Blue
    if (phase === 'Hold') return '#805AD5';   // Lavender
    return '#319795';                         // Calm Teal
  };

  const getPhaseInstruction = () => {
    if (phase === 'Inhale') return 'Inhale quietly through your nose...';
    if (phase === 'Hold') return 'Hold your breath gently and relax your shoulders...';
    return 'Exhale slowly and completely through your mouth...';
  };

  const getCircleScale = () => {
    if (!isActive) return 1;
    if (phase === 'Inhale') return 1.35;
    if (phase === 'Hold') return 1.35;
    return 1;
  };

  return (
    <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFC 100%)', border: '1.5px solid var(--color-border)' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary-soft)', color: 'var(--color-primary)', padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 700, marginBottom: '1rem' }}>
        <Wind size={16} /> Interactive Calmness Tool
      </div>

      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>4-7-8 Relaxing Breath Guide</h3>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', maxWidth: '500px', margin: '0 auto 1.75rem' }}>
        Soothe your nervous system, lower acute panic, and ground your heart rate with this clinically proven breathing cycle.
      </p>

      {/* Visual Pulsing Breathing Circle */}
      <div style={{ position: 'relative', width: 220, height: 220, margin: '0 auto 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Animated Expanding Glow Ring */}
        <div style={{
          position: 'absolute',
          width: 190,
          height: 190,
          borderRadius: '50%',
          background: getPhaseColor(),
          opacity: 0.15,
          transform: `scale(${getCircleScale() * 1.15})`,
          transition: phase === 'Inhale' ? 'transform 4s ease-out' : phase === 'Exhale' ? 'transform 8s ease-in' : 'none'
        }} />

        {/* Main Breathing Circle */}
        <div style={{
          width: 170,
          height: 170,
          borderRadius: '50%',
          background: `radial-gradient(circle, #FFFFFF 30%, ${getPhaseColor()} 120%)`,
          boxShadow: `0 8px 24px rgba(66, 153, 225, 0.25)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${getCircleScale()})`,
          transition: phase === 'Inhale' ? 'transform 4s ease-out' : phase === 'Exhale' ? 'transform 8s ease-in' : 'none',
          color: 'var(--color-text-main)',
          zIndex: 2
        }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: getPhaseColor(), textTransform: 'uppercase', letterSpacing: '1px' }}>
            {isActive ? phase : 'Ready'}
          </span>
          <span style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.1, color: 'var(--color-text-main)' }}>
            {isActive ? countdown : '4-7-8'}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            {isActive ? 'seconds' : 'Technique'}
          </span>
        </div>
      </div>

      {/* Instruction text */}
      <div style={{ minHeight: '30px', fontSize: '1rem', fontWeight: 600, color: 'var(--color-text-main)', marginBottom: '1.25rem' }}>
        {isActive ? getPhaseInstruction() : 'Press "Start Breathing" to begin your session'}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`btn ${isActive ? 'btn-secondary' : 'btn-primary'}`}
          style={{ minWidth: 150 }}
        >
          {isActive ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start Breathing</>}
        </button>
        <button
          onClick={handleReset}
          className="btn btn-secondary"
          title="Reset timer"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {completedCycles > 0 && (
        <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600 }}>
          ✓ Completed {completedCycles} full relaxing {completedCycles === 1 ? 'cycle' : 'cycles'}. Notice how your body feels.
        </div>
      )}
    </div>
  );
}
