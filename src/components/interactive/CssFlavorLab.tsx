import { useState } from 'react';
import { CodeBlock } from '../tutorial/CodeBlock';

type FlavorKey = 'vanilla' | 'scss' | 'tailwind' | 'bootstrap' | 'mui';

interface FlavorSpec {
  key: FlavorKey;
  label: string;
  bestFor: string;
  tradeoff: string;
  language: string;
  title: string;
  code: string;
}

const flavors: FlavorSpec[] = [
  {
    key: 'vanilla',
    label: 'Vanilla CSS3',
    bestFor: 'Zero-dependency sites, design token systems, Cloudflare Pages speed.',
    tradeoff: 'Maximum control & smallest bundle; you invent naming conventions (BEM).',
    language: 'css',
    title: 'feature-card.css',
    code: `.feature-card {
  padding: 1.25rem;
  border-radius: 14px;
  background: var(--bg-surface);
  border: 1px solid color-mix(in srgb, var(--accent-primary) 40%, transparent);
}
.feature-card:hover { transform: translateY(-3px); }`,
  },
  {
    key: 'scss',
    label: 'SCSS / Sass',
    bestFor: 'Enterprise Angular/React apps using BEM partials, mixins, and theming.',
    tradeoff: 'Clean nesting & reusable mixins; adds Sass build step.',
    language: 'scss',
    title: '_feature-card.scss',
    code: `$brand-pink: #cd6799;

.feature-card {
  border-top: 4px solid $brand-pink;
  padding: 1.25rem;

  &__btn {
    border: 1px solid $brand-pink;
    &:hover { background: rgba($brand-pink, 0.1); }
  }
}`,
  },
  {
    key: 'tailwind',
    label: 'Tailwind CSS',
    bestFor: 'Fast product teams & SaaS UIs with component-scoped styling.',
    tradeoff: 'Super fast iteration & tiny purged CSS; verbose class strings in JSX.',
    language: 'tsx',
    title: 'FeatureCard.tsx (Tailwind)',
    code: `<div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-xl">
  <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-400">
    TAILWIND
  </span>
  <h3 className="mt-2 font-bold text-white">Cloud-Native UI</h3>
  <button className="mt-4 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm text-white">
    Inspect Pattern
  </button>
</div>`,
  },
  {
    key: 'bootstrap',
    label: 'Bootstrap 5',
    bestFor: 'Rapid internal tools, CRUD admin portals, legacy upgrades.',
    tradeoff: 'Predictable grid & ready-made widgets; generic default look if unthemed.',
    language: 'html',
    title: 'feature-card.html (Bootstrap 5)',
    code: `<div class="card border-secondary">
  <div class="card-header bg-primary text-white text-uppercase small fw-bold">
    Bootstrap 5
  </div>
  <div class="card-body">
    <h5 class="card-title">Cloud-Native UI</h5>
    <p class="card-text">Pre-built grid and accessible utility helpers.</p>
    <button class="btn btn-primary btn-sm">Inspect Pattern</button>
  </div>
</div>`,
  },
  {
    key: 'mui',
    label: 'Material UI (MUI)',
    bestFor: 'Complex B2B enterprise dashboards needing accessible data tables & forms.',
    tradeoff: 'Rich interactive components out of the box; heavier JS bundle.',
    language: 'tsx',
    title: 'FeatureCard.tsx (MUI sx tokens)',
    code: `<Card elevation={6} sx={{ p: 2.5, borderRadius: 2 }}>
  <Typography variant="overline" color="secondary">
    Material UI
  </Typography>
  <Typography variant="h6">Cloud-Native UI</Typography>
  <Button variant="contained" color="secondary" sx={{ mt: 2 }}>
    Inspect Pattern
  </Button>
</Card>`,
  },
];

export function CssFlavorLab() {
  const [selected, setSelected] = useState<FlavorKey>('vanilla');
  const current = flavors.find((f) => f.key === selected) ?? flavors[0];

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Live CSS Multi-Flavor Switcher Lab</h4>
          <p>Same UI component rendered live in 5 distinct CSS flavors &amp; conventions</p>
        </div>
        <div className="filter-pills" role="tablist" aria-label="CSS flavor selector">
          {flavors.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={selected === f.key}
              className={`filter-pill ${selected === f.key ? 'active' : ''}`}
              onClick={() => setSelected(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="switcher-body" role="tabpanel">
        <p className="switcher-use" style={{ marginBottom: '0.25rem' }}>
          <strong>Best use case:</strong> {current.bestFor}
        </p>
        <p className="switcher-summary" style={{ marginBottom: 0 }}>
          <strong>Trade-off:</strong> {current.tradeoff}
        </p>

        <div className="flavor-preview-stage">
          <div className="flavor-card-shell" aria-label={`${current.label} live preview`}>
            {selected === 'bootstrap' ? (
              <div className="fd-bootstrap">
                <div className="fd-bootstrap-head">Bootstrap 5</div>
                <div className="fd-bootstrap-body">
                  <h6>Cloud-Native UI</h6>
                  <p>Same semantic card powered by classic card-header &amp; btn helpers.</p>
                  <button type="button" className="fd-btn">
                    Inspect Pattern
                  </button>
                </div>
              </div>
            ) : (
              <div className={`fd-${selected}`}>
                <span className="fd-tag">{current.label}</span>
                <h6>Cloud-Native UI</h6>
                <p>Same semantic card restyled to demonstrate real-world flavor conventions.</p>
                <button type="button" className="fd-btn">
                  Inspect Pattern
                </button>
              </div>
            )}
          </div>

          <CodeBlock
            snippet={{
              title: current.title,
              language: current.language,
              code: current.code,
            }}
          />
        </div>
      </div>
    </div>
  );
}
