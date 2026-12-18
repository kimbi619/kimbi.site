'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import { systems, type SystemLane } from '@/content';

// One beat of the "data flowing through" animation, per step.
const BEAT = 0.8;

function Lane({ lane }: { lane: SystemLane }) {
  const n = lane.nodes.length;
  return (
    <div className={`lane${lane.parallel ? ' lane-parallel' : ''}`}>
      <span className="lane-label">{lane.label}</span>
      <div className="lane-flow">
        <ol className="lane-nodes" style={{ '--n': n, '--beat': `${BEAT}s` } as CSSProperties}>
          {lane.nodes.map((node, i) => (
            <li key={node.title} className="sd-step" style={{ '--i': i } as CSSProperties}>
              {i > 0 && !lane.parallel && <span className="sd-link" aria-hidden="true" />}
              <div className="sd-node">
                <span className="sd-num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{node.title}</strong>
                <span>{node.detail}</span>
              </div>
            </li>
          ))}
        </ol>
        {lane.loop && (
          <div className="lane-loop" aria-label={lane.loop}>
            <span>↺ {lane.loop}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SystemDesign() {
  const [active, setActive] = useState(systems[0].id);
  const system = systems.find((s) => s.id === active) ?? systems[0];

  return (
    <div className="sd">
      <div className="sd-tabs" role="tablist" aria-label="System designs">
        {systems.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`sd-tab-${s.id}`}
            aria-selected={s.id === active}
            aria-controls="sd-panel"
            className="sd-tab"
            onClick={() => setActive(s.id)}
          >
            <span className="sd-tab-dot" aria-hidden="true" />
            {s.file}
          </button>
        ))}
      </div>

      <div className="sd-panel" id="sd-panel" role="tabpanel" aria-labelledby={`sd-tab-${system.id}`} key={system.id}>
        <div className="sd-head">
          <h3>{system.name}</h3>
          <p>{system.summary}</p>
        </div>

        <div className="sd-canvas">
          {system.lanes.map((lane) => (
            <Lane key={lane.label} lane={lane} />
          ))}
        </div>

        <div className="sd-foot">
          <div>
            <span className="label">Design decisions</span>
            <ul className="sd-decisions">
              {system.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="label">Stack</span>
            <ul className="tools sd-stack">
              {system.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
