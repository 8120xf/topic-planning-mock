import type { ReactNode } from 'react';
import HeroVisual from './HeroVisual';

export interface BrandHeroStep {
  no: string;
  label: string;
}

interface BrandHeroProps {
  badge: string;
  tagline: string;
  slogan: string;
  sloganSub: string;
  desc: string;
  steps?: readonly BrandHeroStep[];
  topAction?: ReactNode;
  showVisual?: boolean;
  variant?: 'landing' | 'inline';
}

export default function BrandHero({
  badge,
  tagline,
  slogan,
  sloganSub,
  desc,
  steps,
  topAction,
  showVisual = true,
  variant = 'inline',
}: BrandHeroProps) {
  const isLanding = variant === 'landing';

  return (
    <header className={`creation-hero${isLanding ? ' creation-hero-landing' : ''}`}>
      <div className="creation-hero-top">
        <span className="creation-hero-badge">{badge}</span>
        {topAction}
      </div>

      <div className={`creation-hero-grid${showVisual ? '' : ' creation-hero-grid-compact'}`}>
        <div className="creation-hero-copy">
          <p className="creation-hero-tagline">{tagline}</p>
          <h1 className="creation-hero-slogan">{slogan}</h1>
          <p className="creation-hero-slogan-sub">{sloganSub}</p>
          <p className="creation-hero-desc">{desc}</p>

          {steps && steps.length > 0 && (
            <section className="creation-hero-flow">
              <p className="creation-hero-flow-label">
                <span className="creation-hero-flow-label-en">FLOW</span>
                <span className="creation-hero-flow-label-sep">/</span>
                创作流程
              </p>
              <ol className="creation-hero-step-cards" aria-label="创作流程">
                {steps.map((step) => (
                  <li key={step.no} className="creation-hero-step-card">
                    <span className="creation-hero-step-card-no">{step.no}</span>
                    <span className="creation-hero-step-card-label">{step.label}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {showVisual && <HeroVisual breathing={isLanding} />}
      </div>
    </header>
  );
}
