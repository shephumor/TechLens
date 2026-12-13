import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import devices from "../data";
import { ComponentIcon, DeviceIcon } from "./icons";
import AddToCart from "./AddToCart";
import "./ComponentDetail.css";

const SECTIONS = [
  { id: "overviewSection", label: "Overview" },
  { id: "howItWorksSection", label: "How It Works" },
  { id: "specsSection", label: "Specifications" },
  { id: "connectionsSection", label: "Connections" },
  { id: "problemsSection", label: "Common Problems" },
];

function Svg({ size = 16, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  );
}

const BackArrow = () => (
  <Svg style={{ marginRight: "0.5rem" }}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </Svg>
);

function NotFound({ message }) {
  return (
    <div className="not-found-section section">
      <div className="container text-center">
        <div className="not-found-icon">
          <Svg size={64} strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="11" y1="8" x2="11" y2="12" />
            <line x1="11" y1="16" x2="11.01" y2="16" />
          </Svg>
        </div>
        <h1 className="not-found-title">Component Not Found</h1>
        <p className="not-found-text">{message}</p>
        <Link to="/explore" className="btn btn-primary">
          Return to Explore
        </Link>
      </div>
    </div>
  );
}

function ComponentDetail() {
  const { deviceId, componentId } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  const device = devices.find((d) => d.id === deviceId);
  const component = device?.components.find((c) => c.id === componentId);

  useEffect(() => {
    if (component) {
      document.title = `${component.name} — ${device.name} — TechLens`;
    }
    return () => {
      document.title = "TechLens";
    };
  }, [component, device]);

  // highlight the nav item for the section currently in view
  useEffect(() => {
    if (!component) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [component]);

  if (!device) {
    return (
      <NotFound
        message={`No device with the ID "${deviceId}" was found in TechLens.`}
      />
    );
  }
  if (!component) {
    return (
      <NotFound
        message={`No component with the ID "${componentId}" was found for the ${device.name}.`}
      />
    );
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setActiveSection(id);
  }

  const connected = (component.connectedTo || [])
    .map((id) => device.components.find((c) => c.id === id))
    .filter(Boolean);

  const related = device.components
    .filter((c) => c.id !== component.id)
    .slice(0, 3);

  const componentPath = (id) => `/device/${device.id}/${id}`;

  return (
    <main>
      {/* Header */}
      <section className="comp-header-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/explore" className="breadcrumb-link">Explore</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to={`/device/${device.id}`} className="breadcrumb-link">
              {device.name}
            </Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">{component.name}</span>
          </nav>

          <div className="comp-hero-layout">
            <div className="comp-hero-text">
              <span className="comp-device-label">
                <DeviceIcon iconKey={device.iconKey} size={14} />
                {device.name} Component
              </span>
              <h1 className="comp-hero-title">{component.name}</h1>
              <p className="comp-hero-desc">{component.shortDescription}</p>
              <AddToCart device={device} component={component} />
              <Link to={`/device/${device.id}`} className="btn btn-outline">
                <BackArrow />
                Back to {device.name}
              </Link>
            </div>
            <div className="comp-hero-visual">
              <ComponentIcon iconKey={component.iconKey} size={96} />
            </div>
          </div>
        </div>
      </section>

      {/* Section navigation */}
      <nav className="section-nav" aria-label="Component sections">
        <div className="section-nav-inner">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`section-nav-item${activeSection === s.id ? " active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(s.id);
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Overview */}
      <section id="overviewSection" className="comp-content-section section">
        <div className="container">
          <h2 className="section-title">What is {component.name}?</h2>
          <p className="comp-description">{component.description}</p>

          <div className="function-card">
            <div className="function-card-label">Main Function</div>
            <p className="function-card-text">{component.function}</p>
          </div>

          {component.fact && (
            <div className="fact-highlight-card">
              <div className="fact-highlight-label">Did You Know?</div>
              <p className="fact-highlight-text">{component.fact}</p>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section id="howItWorksSection" className="comp-content-section section bg-alt">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="how-it-works-text">{component.howItWorks}</p>

          {component.flowSteps?.length > 0 && (
            <div className="flow-diagram-wrapper">
              <h3 className="flow-diagram-title">Step-by-Step Process</h3>
              <div className="flow-diagram">
                {component.flowSteps.map((step, index) => (
                  <div className="flow-step" key={step}>
                    <div className="flow-step-node">
                      <span className="flow-step-number">{index + 1}</span>
                      <span className="flow-step-label">{step}</span>
                    </div>
                    {index < component.flowSteps.length - 1 && (
                      <div className="flow-step-arrow">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Specifications */}
      <section id="specsSection" className="comp-content-section section">
        <div className="container">
          <h2 className="section-title">Key Specifications</h2>
          {component.specifications?.length > 0 ? (
            <>
              <p className="specs-note">
                These are general educational values. Exact specifications vary
                by model and manufacturer.
              </p>
              <div className="specs-grid">
                {component.specifications.map((spec) => (
                  <div className="spec-card" key={spec.label}>
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted">No specifications available for this component.</p>
          )}
        </div>
      </section>

      {/* Connections */}
      <section id="connectionsSection" className="comp-content-section section bg-alt">
        <div className="container">
          <h2 className="section-title">Works With</h2>
          {connected.length > 0 ? (
            <>
              <p className="connections-subtitle">
                The {component.name} communicates with the following components
                inside the {device.name}. Click any component to learn more
                about it.
              </p>

              <div className="relationship-visual">
                <div className="rel-center">
                  <div className="rel-node rel-node-selected">
                    <div className="rel-node-icon">
                      <ComponentIcon iconKey={component.iconKey} size={24} />
                    </div>
                    <span>{component.name}</span>
                  </div>
                </div>
                <div className="rel-arrow">
                  <Svg size={24}>
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <polyline points="19 12 12 19 5 12" />
                  </Svg>
                  <span className="rel-arrow-label">communicates with</span>
                </div>
                <div className="rel-connected">
                  {connected.map((c) => (
                    <Link
                      key={c.id}
                      to={componentPath(c.id)}
                      className="rel-node rel-node-connected"
                      title={`View ${c.name}`}
                    >
                      <div className="rel-node-icon">
                        <ComponentIcon iconKey={c.iconKey} size={20} />
                      </div>
                      <span>{c.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="connections-chips">
                {connected.map((c) => (
                  <Link
                    key={c.id}
                    to={componentPath(c.id)}
                    className="connection-chip connection-chip-link"
                  >
                    <div className="connection-chip-icon">
                      <ComponentIcon iconKey={c.iconKey} size={18} />
                    </div>
                    <span>{c.name}</span>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted">No connection data available.</p>
          )}
        </div>
      </section>

      {/* Common problems */}
      <section id="problemsSection" className="comp-content-section section">
        <div className="container">
          <h2 className="section-title">Common Problems</h2>
          {component.commonProblems?.length > 0 ? (
            <>
              <p className="problems-subtitle">
                These are typical issues associated with this component — for
                informational purposes only.
              </p>
              <div className="problems-grid">
                {component.commonProblems.map((p) => (
                  <div className="problem-card" key={p.title}>
                    <div className="problem-header">
                      <span className="problem-icon">
                        <Svg size={20}>
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                          <line x1="12" y1="9" x2="12" y2="13" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </Svg>
                      </span>
                      <h3 className="problem-title">{p.title}</h3>
                    </div>
                    <p className="problem-description">{p.description}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted">No problem data available.</p>
          )}

          <div className="troubleshoot-cta">
            <button
              className="btn btn-outline"
              onClick={() => navigate("/troubleshoot", { state: { deviceId: device.id } })}
            >
              Troubleshoot This {device.name}
            </button>
          </div>
        </div>
      </section>

      {/* Related components */}
      {related.length > 0 && (
        <section id="relatedSection" className="comp-content-section section bg-alt">
          <div className="container">
            <h2 className="section-title">Explore Other Components</h2>
            <p className="related-subtitle">
              Continue exploring the {device.name}'s internal components.
            </p>
            <div className="related-grid">
              {related.map((c) => (
                <Link key={c.id} to={componentPath(c.id)} className="related-card">
                  <div className="related-card-icon">
                    <ComponentIcon iconKey={c.iconKey} size={28} />
                  </div>
                  <div className="related-card-body">
                    <h4 className="related-card-name">{c.name}</h4>
                    <p className="related-card-desc">{c.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="related-back">
              <Link to={`/device/${device.id}`} className="btn btn-outline">
                <BackArrow />
                View All {device.name} Components
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default ComponentDetail;
