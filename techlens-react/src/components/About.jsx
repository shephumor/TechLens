// About.jsx
// The About page for TechLens.
// Contains:
//   - Page hero banner
//   - "How TechLens Works" — 3 step section (Search → Explore → Understand)
//   - "Built for curious minds" mission card
// onNavigate is passed as a prop so the "Start Exploring" button can navigate to Explore.

function About({ onNavigate }) {
  // The three steps for "How TechLens Works"
  const steps = [
    {
      id: 1,
      title: "Search a Device",
      description:
        "Find the gadget you want to learn about using our extensive device library.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Explore Its Components",
      description:
        "Peel back the layers to see the internal hardware that powers your device.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Understand How It Works",
      description:
        "Learn what each part does and how everything connects together.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
  ];

  return (
    <div style={{ paddingTop: "5rem" }}>
      {/* ── Page Hero ────────────────────────────────────────── */}
      <section
        className="hero"
        style={{ minHeight: "30vh", padding: "6rem 1.5rem 3rem" }}
      >
        <div className="hero-content">
          <h1 className="hero-title">
            About <span className="text-accent">TechLens</span>
          </h1>
          <p className="hero-subtitle">
            An interactive platform for curious minds who want to understand the
            technology around them.
          </p>
        </div>
      </section>

      {/* ── How TechLens Works ───────────────────────────────── */}
      <section className="how-it-works section bg-alt">
        <div className="container">
          <h2 className="section-title text-center">How TechLens Works</h2>

          {/* Steps rendered using .map() — demonstrates reusability with arrays */}
          <div className="steps-container">
            {steps.map((step, index) => (
              <>
                {/* Step item */}
                <div className="step-item" key={step.id}>
                  <div className="step-icon">
                    <span className="step-number">{step.id}</span>
                    {step.icon}
                  </div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.description}</p>
                </div>

                {/* Connector line between steps (not after the last one) */}
                {index < steps.length - 1 && (
                  <div className="step-connector" key={`connector-${step.id}`} />
                )}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission Card ─────────────────────────────────────── */}
      <section className="cta-section section">
        <div className="container text-center">
          <div className="cta-card">
            <h2>Built for curious minds</h2>
            <p>
              TechLens is designed for students, professionals, and anyone who
              wants to demystify modern electronics. Understand the hardware that
              runs our digital world — one component at a time.
            </p>
            {/* Button navigates to Explore page using the onNavigate prop */}
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("explore")}
            >
              Start Exploring
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
