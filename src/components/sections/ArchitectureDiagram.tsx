import { useId, useState } from 'react';
const stages = [
  [
    'Inputs',
    'A soil image feeds the classification path. Soil features and weather information support the recommendation and advisory paths.',
  ],
  [
    'Models',
    'EfficientNetB2 classifies soil images. A separately serialized model handles crop recommendation from processed features.',
  ],
  [
    'Service',
    'FastAPI exposes REST endpoints. Celery handles background work. MySQL and SQLAlchemy provide storage and database access.',
  ],
  [
    'Interface',
    'The advisory experience brings together crop recommendations, multilingual support through Sarvam and an agriculture-specific chatbot.',
  ],
];
export function ArchitectureDiagram() {
  const [step, setStep] = useState(0);
  const id = useId();
  return (
    <div className="diagram">
      <div className="diagram-flow">
        <svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 20 H600" pathLength="1" />
        </svg>
        {stages.map(([name], i) => (
          <button
            key={name}
            onClick={() => setStep(i)}
            aria-controls={id}
            aria-pressed={step === i}
          >
            <i />
            {name}
          </button>
        ))}
      </div>
      <p id={id} aria-live="polite">
        {stages[step][1]}
      </p>
    </div>
  );
}
