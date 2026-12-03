import { Link } from 'react-router-dom'
import './Landing.css'

const previewImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ8zuiVo6bth1bA2VHuxTTm6IdrS46tmuU26lIrEIUPB1TUjEsCIyCwHz--X9lk-GzJrNliZcQqm8JuN61ZeKbwRn09HENwuCuxRl464xa6HB3FFecA1e6X6ej7JNXmAC4soTE1KWE2R9wVg3urxysokJb7LCR3xs740LQ7VdgyMzi6XdFkswDpa7ckMNQPNRJ7VAuVcurUXZnSfYzW6ttKTAAFDRZv6Rrn7-cwuHSqQhTsqAXRQjSHw'

function Brand() {
  return (
    <Link className="landing-brand" to="/" aria-label="JobHub AI home">
      <span className="landing-brand-mark" aria-hidden="true">J</span>
      <span>JOBHUB <b>AI</b></span>
    </Link>
  )
}

export default function Landing() {
  return (
    <div className="landing-page">
      <div className="landing-glow landing-glow-one" aria-hidden="true" />
      <div className="landing-glow landing-glow-two" aria-hidden="true" />

      <header className="landing-header">
        <div className="landing-header-inner">
          <Brand />
          <nav className="landing-nav" aria-label="Main navigation">
            <Link className="landing-nav-active" to="/login">Find Jobs</Link>
            <Link to="/companies">Companies</Link>
            <Link to="/register">For Recruiters</Link>
          </nav>
          <div className="landing-actions">
            <Link className="landing-login" to="/login">Log in</Link>
            <Link className="landing-button landing-button-small" to="/register">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="landing-main">
        <div className="landing-content">
          <section className="landing-copy">
            <div className="landing-eyebrow">
              <span className="landing-status-dot" />
              JOBHUB INTELLIGENCE
            </div>
            <h1>The right people.<br />The right opportunities.</h1>
            <p className="landing-description">
              One platform for finding work and building teams with real-time AI alignment.
            </p>
            <div className="landing-ctas">
              <Link className="landing-button" to="/register">Get Started <span aria-hidden="true">↗</span></Link>
              <Link className="landing-button landing-button-secondary" to="/login">Explore Jobs</Link>
            </div>
            <div className="landing-trust">
              <span className="landing-trust-line" />
              <span>Talent and opportunity, aligned.</span>
            </div>
          </section>

          <div className="landing-preview-wrap">
            <div className="landing-preview">
              <img src={previewImage} alt="Editorial illustration representing AI-powered job search" />
              <div className="landing-preview-shade" />
              <div className="landing-preview-label">
                <span className="landing-spark" aria-hidden="true">✳</span>
                <div>
                  <strong>Smarter connections start here</strong>
                  <span>Discover work that fits your next move</span>
                </div>
                <span className="landing-match">AI MATCH</span>
              </div>
            </div>
            <div className="landing-preview-caption"><span /> A more thoughtful way to find your fit</div>
          </div>
        </div>
      </main>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <span>© 2025 JOBHUB AI</span>
          <nav aria-label="Footer navigation">
            <Link to="/login">Candidates</Link>
            <Link to="/register">Recruiters</Link>
            <Link to="/companies">Companies</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
