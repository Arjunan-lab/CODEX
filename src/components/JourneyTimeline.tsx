import { useRef, useState } from 'react';
import { programs } from '../data/reel';
export function JourneyTimeline() {
  const [selected, setSelected] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const images = [
    'infosys_springboard_cert.webp',
    'samsung_innovation_cert.webp',
    '',
    'judahcode_internship_cert.webp',
  ];
  return (
    <section className="paper-block frame experience" id="journey">
      <div className="section-tag">Experience</div>
      <h2>Programs & practice.</h2>
      <ol>
        {programs.map((program, i) => (
          <li key={program.title}>
            <div className="timeline-title">
              <h3>{program.title}</h3>
              <span>{program.role}</span>
            </div>
            <div>
              <p>{program.detail}</p>
              {program.file && (
                <button
                  className="text-link"
                  onClick={() => {
                    const d = viewer.current;
                    if (!d) return;
                    setSelected(i);
                    d.showModal();
                  }}
                >
                  View credential
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
      <dialog
        ref={viewer}
        className="credential"
        aria-labelledby="credential-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
      >
        <div>
          <button className="text-link" onClick={() => viewer.current?.close()}>
            Close ×
          </button>
          <h3 id="credential-title">{programs[selected ?? 0].title}</h3>
          <img
            src={
              selected !== null
                ? '/assets/certificates/' + images[selected]
                : undefined
            }
            alt={programs[selected ?? 0].title + ' certificate'}
          />
          <a
            className="text-link"
            href={'/assets/' + programs[selected ?? 0].file}
            target="_blank"
            rel="noreferrer"
          >
            Open certificate PDF
          </a>
        </div>
      </dialog>
    </section>
  );
}
