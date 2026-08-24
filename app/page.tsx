"use client";

import { useState } from "react";

type Mode = "professional" | "powerhouse" | "mentor";

const modeCopy: Record<
  Mode,
  { label: string; kicker: string; title: string; description: string }
> = {
  professional: {
    label: "Classic",
    kicker: "Football coach in Nairobi",
    title: "Football training and athlete development",
    description:
      "Individual, small group, team, and fitness training for football players.",
  },
  powerhouse: {
    label: "Dark",
    kicker: "Performance training",
    title: "Football performance training",
    description:
      "Training sessions focused on technical development, fitness, and game intelligence.",
  },
  mentor: {
    label: "Natural",
    kicker: "Youth and player development",
    title: "Coaching for players at every level",
    description:
      "Structured coaching that supports football skills, decision-making, and character development.",
  },
};

const specialties = [
  "Technical Development",
  "Mental Strength",
  "Game Intelligence",
  "Character Building",
];
const credentials = [
  "FIFA Medical Diploma",
  "CAF Licensed Coach",
  "FIFA Safeguarding",
  "REVIVR & iUSCA Certified",
  "NZ Concussion Certified",
];
const locations = ["Msa Road", "Langata Road", "Thika Road", "Ngong Road"];

export default function Home() {
  const [mode, setMode] = useState<Mode>("professional");
  const copy = modeCopy[mode];

  return (
    <main className={`site mode-${mode}`}>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="Mayuen Deng home">
          <span>MD</span> MAYUEN DENG
        </a>
        <div className="mode-switcher" aria-label="Theme preview">
          {(Object.keys(modeCopy) as Mode[]).map((key, index) => (
            <button
              className={mode === key ? "active" : ""}
              key={key}
              onClick={() => setMode(key)}
              aria-pressed={mode === key}
            >
              <b>0{index + 1}</b> {modeCopy[key].label}
            </button>
          ))}
        </div>
        <a className="nav-link" href="mailto:ddmayuen@gmail.com">
          Start a conversation <span>↗</span>
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="hero-description">{copy.description}</p>
          <div className="hero-actions">
            <a className="button primary" href="tel:0712746841">
              Book a session <span>↗</span>
            </a>
            <a className="text-link" href="#approach">
              Explore the approach <span>↓</span>
            </a>
          </div>
        </div>
        <div
          className="hero-image reveal"
          role="img"
          aria-label="Mayuen Deng coaching football on the pitch"
        >
          <div className="image-caption">
            <span>01</span>
            <span>
              ON THE PITCH
              <br />
              IN THE DETAILS
            </span>
          </div>
        </div>
        <div className="hero-stamp">
          <strong>FOCUS</strong>
        </div>
      </section>

      <section className="proof shell">
        <div className="proof-intro">
          <span className="section-number">01 / 04</span>
          <p>
            Credentials that keep development grounded in care, performance and
            the real demands of the game.
          </p>
        </div>
        <div className="credentials">
          {credentials.map((credential, index) => (
            <div className="credential" key={credential}>
              <span>0{index + 1}</span>
              <strong>{credential}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="approach shell" id="approach">
        <div className="section-heading">
          <span className="section-number">02 / 04</span>
          <h2>
            Training
            <br />
            <em>areas</em>
          </h2>
        </div>
        <div className="approach-body">
          <p className="lead">Sessions cover the following areas.</p>
          <p>
            Mayuen Deng develops the complete athlete through focused sessions
            Training is adapted to the player, group, or team. Sessions can be
            scheduled at locations across Nairobi.
          </p>
          <div className="specialty-list">
            {specialties.map((specialty, index) => (
              <div className="specialty" key={specialty}>
                <span>0{index + 1}</span>
                <strong>{specialty}</strong>
                <span className="arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services shell">
        <div className="section-heading">
          <span className="section-number">03 / 04</span>
          <h2>
            Training
            <br />
            <em>services</em>
          </h2>
        </div>
        <div className="service-grid">
          <article>
            <span>01</span>
            <h3>One-on-One</h3>
            <p>Individual training based on player needs.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Small Group</h3>
            <p>Training for a small number of players.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Team Coaching</h3>
            <p>Technical and tactical training for teams.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Performance</h3>
            <p>Fitness and performance training for football.</p>
          </article>
        </div>
      </section>

      <section className="record shell">
        <div className="record-title">
          <span className="section-number">04 / 04</span>
          <h2>
            Coaching
            <br />
            experience
          </h2>
        </div>
        <div className="record-stats">
          <div>
            <strong>EA CUP</strong>
            <span>
              East Africa Cup
              <br />
              Winner
            </span>
          </div>
          <div>
            <strong>NATIONALS</strong>
            <span>
              Kenya Secondary Schools
              <br />
              National Champion
            </span>
          </div>
          <div>
            <strong>ELITE</strong>
            <span>
              Players developed to
              <br />
              PSC Turkey U20 and KWPL
            </span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-inner">
          <div>
            <p className="eyebrow">Available across Nairobi</p>
            <h2>
              Contact
              <br />
              <em>Mayuen Deng.</em>
            </h2>
          </div>
          <div className="contact">
            <a href="tel:0712746841">
              0712 746 841 <span>↗</span>
            </a>
            <a href="mailto:ddmayuen@gmail.com">
              ddmayuen@gmail.com <span>↗</span>
            </a>
            <p>{locations.join("  /  ")}</p>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>THUNDERCATS SPORTS ACADEMY / FOUNDER</span>
          <span>© {new Date().getFullYear()} MAYUEN DENG</span>
        </div>
      </footer>
    </main>
  );
}
