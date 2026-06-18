export default function HeroVisual({ breathing = false }: { breathing?: boolean }) {
  return (
    <div className={`hero-visual${breathing ? ' hero-visual-breathing' : ''}`} aria-hidden>
      <div className="hero-visual-glow" />
      <div className="hero-visual-ring hero-visual-ring-3" />
      <div className="hero-visual-ring hero-visual-ring-2" />
      <div className="hero-visual-ring hero-visual-ring-1" />
      <div className="hero-visual-core">
        <span className="hero-visual-core-label">AI TOPIC</span>
        <span className="hero-visual-core-bars" aria-hidden>
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="hero-visual-core-hint">三套方案</span>
      </div>
    </div>
  );
}
