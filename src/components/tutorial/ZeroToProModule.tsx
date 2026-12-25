import { useState } from 'react';
import type { StageKey, TutorialModuleData } from '../../data/types';
import { CodeBlock } from './CodeBlock';

interface ZeroToProModuleProps {
  module: TutorialModuleData;
  isStageDone: (moduleId: string, stageKey: StageKey) => boolean;
  onToggleStageDone: (moduleId: string, stageKey: StageKey) => void;
}

export function ZeroToProModule({
  module,
  isStageDone,
  onToggleStageDone,
}: ZeroToProModuleProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = module.stages[activeIndex];
  const done = isStageDone(module.id, stage.key);

  return (
    <article className="tutorial-module" id={module.id}>
      <header className="tutorial-header">
        <div className="tutorial-meta">
          <span className="uow-pill">{module.uowId}</span>
          <span className="difficulty-pill">{module.difficulty}</span>
          <span className="chip">{module.phase}</span>
        </div>
        <h3>{module.title}</h3>
        <p>{module.subtitle}</p>
      </header>

      <div className="stage-stepper" role="tablist" aria-label={`${module.title} stages`}>
        {module.stages.map((item, idx) => {
          const itemDone = isStageDone(module.id, item.key);
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`stage-tab ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="stage-index">
                Stage {idx + 1}
                {itemDone && <span className="stage-done-dot" aria-label="Completed">✓</span>}
              </span>
              <span className="stage-label">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="stage-body" role="tabpanel">
        <h4>{stage.headline}</h4>
        <p>{stage.summary}</p>

        <ul className="stage-points">
          {stage.bullets.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        {stage.code && <CodeBlock snippet={stage.code} />}

        {stage.callout && (
          <div className={`callout ${stage.callout.tone === 'info' ? '' : stage.callout.tone}`}>
            <strong>{stage.callout.title}</strong>
            <span>{stage.callout.body}</span>
          </div>
        )}

        <footer className="stage-footer">
          <button
            type="button"
            className={`complete-btn ${done ? 'done' : ''}`}
            onClick={() => onToggleStageDone(module.id, stage.key)}
          >
            {done ? '✓ Stage Completed' : 'Mark Stage Complete'}
          </button>

          <div className="stage-nav">
            <button
              type="button"
              className="icon-btn"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            >
              ← Prev
            </button>
            <button
              type="button"
              className="icon-btn"
              disabled={activeIndex === module.stages.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(module.stages.length - 1, i + 1))}
            >
              Next →
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
}
