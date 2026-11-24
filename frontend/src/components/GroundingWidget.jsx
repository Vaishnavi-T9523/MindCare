import React, { useState } from 'react';
import { Eye, Hand, Volume2, Flower, Coffee, Check, RotateCcw } from 'lucide-react';

const groundingSteps = [
  {
    count: 5,
    sense: 'SEE',
    instruction: 'Look around you and notice 5 things you can see right now.',
    hint: 'Examples: a picture on the wall, light reflecting on the table, your shoes, a tree outside, a shadow.',
    icon: Eye,
    color: '#2B6CB0'
  },
  {
    count: 4,
    sense: 'FEEL',
    instruction: 'Notice 4 things you can physically feel against your skin.',
    hint: 'Examples: your feet planted on the floor, the texture of your trousers, the cool air on your hands, your back against the chair.',
    icon: Hand,
    color: '#805AD5'
  },
  {
    count: 3,
    sense: 'HEAR',
    instruction: 'Listen carefully and identify 3 distinct sounds in your surroundings.',
    hint: 'Examples: a distant vehicle, a ceiling fan whirring, birds chirping, the clock ticking, your own breathing.',
    icon: Volume2,
    color: '#319795'
  },
  {
    count: 2,
    sense: 'SMELL',
    instruction: 'Breathe in and notice 2 things you can smell right now.',
    hint: 'Examples: fresh morning air, coffee/tea, scented soap, fabric softener, or the scent of a room book.',
    icon: Flower,
    color: '#D69E2E'
  },
  {
    count: 1,
    sense: 'TASTE',
    instruction: 'Focus your attention on 1 thing you can taste in your mouth.',
    hint: 'Examples: a sip of cool water, lingering mint toothpaste, or simply the neutral, clean taste of your tongue resting behind your teeth.',
    icon: Coffee,
    color: '#E53E3E'
  }
];

export default function GroundingWidget() {
  const [completed, setCompleted] = useState([false, false, false, false, false]);

  const toggleStep = (idx) => {
    const updated = [...completed];
    updated[idx] = !updated[idx];
    setCompleted(updated);
  };

  const handleReset = () => {
    setCompleted([false, false, false, false, false]);
  };

  const allCompleted = completed.every(Boolean);

  return (
    <div className="card" style={{ padding: '2rem 1.75rem', background: '#FFFFFF' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)' }}>5-4-3-2-1 Sensory Grounding Tool</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
            Anchors your nervous system to the present moment when experiencing racing thoughts or panic.
          </p>
        </div>
        <button onClick={handleReset} className="btn btn-secondary btn-sm">
          <RotateCcw size={14} /> Start Over
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {groundingSteps.map((step, idx) => {
          const StepIcon = step.icon;
          const isDone = completed[idx];

          return (
            <div
              key={idx}
              onClick={() => toggleStep(idx)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${isDone ? 'var(--color-verified-border)' : 'var(--color-border)'}`,
                backgroundColor: isDone ? 'var(--color-verified-bg)' : '#F8FAFC',
                cursor: 'pointer',
                transition: 'all 0.15s ease-in-out'
              }}
            >
              {/* Checkbox Icon */}
              <div style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: isDone ? 'var(--color-verified)' : '#FFFFFF',
                border: `2px solid ${isDone ? 'var(--color-verified)' : '#CBD5E0'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0,
                marginTop: '0.15rem'
              }}>
                {isDone && <Check size={16} strokeWidth={3} />}
              </div>

              {/* Step Content */}
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    backgroundColor: step.color,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px'
                  }}>
                    {step.count} THINGS YOU {step.sense}
                  </span>
                  <StepIcon size={16} color={step.color} />
                </div>
                <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--color-text-main)', marginBottom: '0.2rem' }}>
                  {step.instruction}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                  {step.hint}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {allCompleted && (
        <div style={{ marginTop: '1.25rem', padding: '1rem', background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: 'var(--radius-md)', textAlign: 'center', color: '#22543D', fontWeight: 600, fontSize: '0.95rem' }}>
          ✨ Well done! You have engaged all five senses and successfully grounded yourself in the present moment. Take one slow, deep breath.
        </div>
      )}
    </div>
  );
}
