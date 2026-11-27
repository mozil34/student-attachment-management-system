
import React, {useState} from "react";
import "./LandingPage.css";

export default function LandingPage({ onLogin }) {
  const services = [
    {
      icon: "🎓",
      title: "Student Portal",
      description:
        "The student portal provides a central place to explore available industrial attachment opportunities, submit applications and follow application progress. Students can also access relevant placement information and submit progress reports as they develop their workplace skills.",
      features: ["Explore opportunities", "Submit applications", "Follow application progress"],
    },
    {
      icon: "🤝",
      title: "Supervision and Guidance",
      description:
        "Academic supervision is an important part of a successful attachment. The portal supports the organisation of supervisor information and progress reviews, helping students and authorised supervisors follow attachment activities and learning progress.",
      features: ["Supervisor information", "Progress reviews", "Academic guidance"],
    },
    {
      icon: "🏢",
      title: "Industry Connections",
      description:
        "Workplace experience helps students connect classroom learning with practical skills. The portal provides a way to organise participating organisation details and publish attachment opportunities for students to explore.",
      features: ["Organisation records", "Published opportunities", "Workplace learning"],
    },
    {
      icon: "📊",
      title: "Progress Monitoring",
      description:
        "Following progress throughout an attachment helps keep important information organised. Students can submit progress reports, while authorised users can review relevant placement details and reports through the portal.",
      features: ["Placement information", "Progress reports", "Review of submitted reports"],
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Explore and Apply",
      description:
        "Browse the available attachment opportunities, read the information provided and identify a placement that suits your area of study. Submit your application through the portal and follow its status.",
    },
    {
      number: "02",
      title: "Confirm Your Placement",
      description:
        "When an application is accepted, review the placement details and relevant attachment dates. Keep the information available to you up to date and follow the guidance provided by your assigned supervisors.",
    },
    {
      number: "03",
      title: "Monitor Your Progress",
      description:
        "As your attachment progresses, submit the required progress reports and keep track of relevant placement information. Supervisors and other authorised users can review the information available to them.",
    },
  ];

  const faqs = [
    {
      question: "What is the Student Industrial Attachment Portal?",
      answer:
        "It is an academic project prototype designed to help organise industrial attachment opportunities, student applications, placements and progress reporting in one web-based system.",
    },
    {
      question: "Who is the portal intended for?",
      answer:
        "The portal is designed around student, administrator, coordinator and supervisor roles. The information and actions available depend on the permissions assigned to each user account.",
    },
    {
      question: "How can a student apply for an opportunity?",
      answer:
        "Sign in using your student account, open the available opportunities section, review a suitable opportunity and submit an application where the application option is available.",
    },
    {
      question: "Can I track my application?",
      answer:
        "Students can use the portal to follow their application information and status. The available information depends on the current state of the application and the features implemented in the system.",
    },
    {
      question: "How are attachment progress reports handled?",
      answer:
        "Students can submit progress reports through the portal. Relevant authorised users can review submitted reports according to the features and permissions available in the system.",
    },
    {
      question: "What should I do if I need help?",
      answer:
        "For account access, application or placement questions, sign in if possible and contact your assigned supervisor or the appropriate university office through its official communication channels.",
    },
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page">
      
<header className="landing-header">
  <a className="landing-brand" href="#home" aria-label="Portal home">
    <span className="brand-emblem">KCA</span>
    <span className="brand-name">
      KCA
      <small>UNIVERSITY</small>
    </span>
  </a>

  <button
    type="button"
    className="mobile-menu-toggle"
    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
    aria-expanded={menuOpen}
    aria-controls="primary-navigation"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? (
      <span className="menu-close-icon" aria-hidden="true">×</span>
    ) : (
      <span className="menu-hamburger-icon" aria-hidden="true">☰</span>
    )}
  </button>

  <nav
    id="primary-navigation"
    className={`landing-nav ${menuOpen ? "is-open" : ""}`}
    aria-label="Main navigation"
  >
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#work" onClick={() => setMenuOpen(false)}>How It Works</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
    <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>

    <button
      type="button"
      className="nav-login"
      onClick={() => {
        setMenuOpen(false);
        onLogin();
      }}
    >
      Login <span aria-hidden="true">→</span>
    </button>
  </nav>
</header>


      <main>
        <section className="landing-hero" id="home">
          <div className="hero-content">
            <span className="hero-eyebrow">
              YOUR JOURNEY. YOUR EXPERIENCE. YOUR FUTURE.
            </span>

            <h1>
              Turning classroom
              <br />
              knowledge into
              <br />
              <span>real-world experience.</span>
            </h1>

            <p>
              Welcome to the KCA Student Industrial Attachment Portal, an
              academic project prototype designed to bring important
              attachment activities together. Explore opportunities, follow
              applications, organise placement information and record your
              progress as you prepare for the world of work.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="button-gold"
                onClick={onLogin}
              >
                Get Started <span aria-hidden="true">→</span>
              </button>

              <a className="button-outline" href="#services">
                Explore Services
              </a>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              Connecting learning with industry
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <img
              src="/images/students-working.jpg"
              alt=""
              className="hero-photo"
            />
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-card visual-card-main">
              <span className="visual-icon">🎓</span>
              <span className="visual-card-label">YOUR NEXT CHAPTER</span>
              <strong>Learn. Apply. Grow.</strong>
              <span className="visual-card-caption">
                Your attachment journey starts here.
              </span>
            </div>

            <div className="visual-card visual-card-top">
              <span>✓</span> Placement tracking
            </div>

            <div className="visual-card visual-card-bottom">
              <span>↗</span> Career development
            </div>
          </div>
        </section>

        <section className="landing-services" id="services">
          <div className="section-heading">
            <span className="section-eyebrow">WHAT WE OFFER</span>
            <h2>Supporting every stage of your attachment journey.</h2>
            <p>
              Discover how the portal brings together opportunities,
              applications, placement information and progress reporting
              for students and authorised users.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-link"
                  onClick={onLogin}
                >
                  Access portal <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-work" id="work">
          <div className="section-heading">
            <span className="section-eyebrow">HOW IT WORKS</span>
            <h2>A clearer path from application to achievement.</h2>
            <p>
              The attachment journey involves preparation, workplace
              learning and regular progress updates. The portal helps
              organise key information throughout these stages.
            </p>
          </div>

          <div className="work-image-wrap">
            <img
              src="/images/it-intern.jpg"
              alt="A professional working on a laptop in an office"
              className="work-image"
              loading="lazy"
            />
            <div className="work-image-caption">
              <span>BUILD YOUR FUTURE</span>
              <strong>Turn knowledge into experience.</strong>
            </div>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className="work-cta">
            <div>
              <h2>Ready to take the next step?</h2>
              <p>
                Sign in to access the portal features available to your role.
              </p>
            </div>
            <button
              type="button"
              className="button-gold"
              onClick={onLogin}
            >
              Login to your portal <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>

        <section className="landing-about landing-section" id="about">
          <div className="about-intro">
            <span className="section-eyebrow">ABOUT THE PROJECT</span>
            <h2>Bringing attachment information into one organised space.</h2>
            <p>
              The KCA Student Industrial Attachment Portal is a web-based
              academic project prototype developed around the management
              of student industrial attachment activities. Its purpose is
              to demonstrate how a centralised system can help organise
              opportunities, applications, placement details and progress
              reports.
            </p>
            <p>
              By bringing these activities together, the project aims to
              reduce reliance on scattered records and make relevant
              attachment information easier for authorised users to access.
              It also provides a practical demonstration of web development,
              database management and role-based access in an educational
              setting.
            </p>
            <button
              type="button"
              className="button-gold"
              onClick={onLogin}
            >
              Explore the Portal <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="about-objectives">
            <article className="objective-card">
              <span className="objective-icon">🎯</span>
              <h3>Our Purpose</h3>
              <p>
                To demonstrate a centralised approach to organising
                industrial attachment information and activities.
              </p>
            </article>

            <article className="objective-card">
              <span className="objective-icon">🗂️</span>
              <h3>Our Approach</h3>
              <p>
                To bring opportunity records, applications, placements
                and progress reports into a structured web-based system.
              </p>
            </article>

            <article className="objective-card">
              <span className="objective-icon">👥</span>
              <h3>Intended Users</h3>
              <p>
                Students, administrators, coordinators and supervisors,
                according to the roles and permissions provided by the system.
              </p>
            </article>

            <article className="objective-card">
              <span className="objective-icon">💡</span>
              <h3>Learning Through Technology</h3>
              <p>
                To demonstrate the practical use of software development
                and database concepts in addressing an organisational need.
              </p>
            </article>
          </div>
        </section>

        <section className="landing-faq landing-section" id="faq">
          <div className="section-heading">
            <span className="section-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Questions? Start here.</h2>
            <p>
              Find general information about the portal, applications,
              supervision and progress reporting.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>
                  {faq.question}
                  <span className="faq-toggle" aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="landing-contact landing-section" id="contact">
          <div className="contact-content">
            <span className="section-eyebrow">CONTACT AND SUPPORT</span>
            <h2>Need assistance with your attachment journey?</h2>
            <p>
              If you have questions about accessing the portal, your
              application or your placement, start by signing in to review
              the information available to you. For further assistance,
              contact your assigned supervisor or the appropriate KCA
              University office through its official communication channels.
            </p>

            <div className="contact-actions">
              <button
                type="button"
                className="button-gold"
                onClick={onLogin}
              >
                Sign In for Assistance <span aria-hidden="true">→</span>
              </button>
              <a className="button-outline" href="#faq">
                Browse FAQs
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-row">
              <span className="contact-info-icon">🎓</span>
              <div>
                <h3>Student enquiries</h3>
                <p>
                  Review application and placement information, or seek
                  guidance from the relevant university office.
                </p>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-icon">🤝</span>
              <div>
                <h3>Supervision support</h3>
                <p>
                  Direct attachment-related questions to your assigned
                  academic supervisor or coordinator.
                </p>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-icon">🔐</span>
              <div>
                <h3>Account access</h3>
                <p>
                  Use the portal login and available account recovery
                  options if you experience difficulty signing in.
                </p>
              </div>
            </div>

            <p className="contact-disclaimer">
              This is an academic project prototype. Contact details and
              support services should be confirmed through official
              university channels.
            </p>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="footer-main">
          <div className="footer-about">
            <a
              className="landing-brand footer-brand"
              href="#home"
              aria-label="Portal home"
            >
              <span className="brand-emblem">KCA</span>
              <span className="brand-name">
                KCA
                <small>UNIVERSITY</small>
              </span>
            </a>

            <p className="footer-description">
              The KCA Student Industrial Attachment Portal is an academic
              project prototype focused on organising attachment
              opportunities, applications, placement information and
              progress reports. It demonstrates how web technology can
              support a more structured attachment management process.
            </p>

            <button
              type="button"
              className="footer-login-button"
              onClick={onLogin}
            >
              Access Student Portal <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#work">How It Works</a>
            <a href="#about">About Us</a>
            <a href="#faq">FAQs</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-column">
            <h3>Portal Services</h3>
            <a href="#services">Student Portal</a>
            <a href="#services">Supervision and Guidance</a>
            <a href="#services">Industry Connections</a>
            <a href="#services">Progress Monitoring</a>
            <a href="#work">Attachment Process</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Need Help?</h3>
            <p>
              Looking for information about the attachment process?
              Browse the FAQs or sign in to access the portal features
              available to your role.
            </p>
            <a className="footer-text-link" href="#faq">
              View frequently asked questions →
            </a>
            <a className="footer-text-link" href="#contact">
              Contact and support →
            </a>
            <button
              type="button"
              className="footer-login-button"
              onClick={onLogin}
            >
              Login <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} KCA Student Attachment Portal.
          </p>
          <p className="footer-project-note">
            Diploma in Information Technology · Academic Project Prototype
          </p>
          <a href="#home" className="footer-back-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
