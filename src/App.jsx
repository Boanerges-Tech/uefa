import React, { useMemo, useState } from "react";

const pageSections = [
  { id: "overview", label: "Overview" },
  { id: "packages", label: "Packages" },
  { id: "purchase-process", label: "Purchase process" },
  { id: "faqs", label: "FAQs" },
  { id: "travel", label: "Travel" },
  { id: "contact", label: "Contact" }
];

const competitionNav = [
  "Matches",
  "Table",
  "UEFA.tv",
  "Draws",
  "Gaming",
  "Stats",
  "Teams",
  "News",
  "Tickets",
  "Final"
];

const highlights = [
  {
    title: "Hospitality seats",
    image:
      "https://editorial.uefa.com/resources/0293-1c5cd00a0980-0cf78196fc2e-1000/format/square1/artboard_1_20241118095203.png?imwidth=988"
  },
  {
    title: "Food and drinks included",
    image:
      "https://editorial.uefa.com/resources/0293-1c5ccfbabf05-9b01aaedd40f-1000/format/square1/icon_drink_120x120_1_.png?imwidth=988"
  }
];

const packageCards = [
  {
    title: "Shared lounges",
    body: "A wide range of hospitality options, from lively lounges just outside the stadium bowl to refined shared spaces with premium dining."
  },
  {
    title: "Private tables",
    body: "Host guests in a more intimate setting with reserved seating, table service, and a polished matchday flow."
  },
  {
    title: "Matchday hosting",
    body: "Official service teams, arrival guidance, and elevated guest handling designed around the UEFA final experience."
  }
];

const purchaseSteps = [
  "Choose your preferred hospitality package and submit your interest.",
  "Review legal documents, package details, and payment options with the official sales team.",
  "Receive confirmation and delivery guidance through the UEFA Mobile Tickets app closer to the final."
];

const trustCards = [
  {
    title: "Payment protected",
    image:
      "https://editorial.uefa.com/resources/0293-1c4edc4d543f-d386f76e4f36-1000/format/square1/unity_20241111112442.png?imwidth=988"
  },
  {
    title: "Official Hospitality managed by UEFA",
    image:
      "https://editorial.uefa.com/resources/0293-1c4edba83ccf-726ca652eb0b-1000/format/square1/care_20241111112223.png?imwidth=988"
  },
  {
    title: "Efficient customer support",
    image:
      "https://editorial.uefa.com/resources/0293-1c4edf91de4d-62ae8a1df549-1000/format/square1/openess_20241111113334.png?imwidth=988"
  },
  {
    title: "High-quality service",
    image:
      "https://editorial.uefa.com/resources/0293-1c63014bcd23-e9cf27bd100a-1000/format/square1/excellence_20241121114447.png?imwidth=988"
  }
];

const faqs = [
  {
    question: "What does official hospitality include?",
    answer:
      "Packages combine premium match seating with food and drink service, dedicated hospitality spaces, and a polished guest journey managed through UEFA's official programme."
  },
  {
    question: "How are tickets delivered?",
    answer:
      "Delivery is handled digitally through the UEFA Mobile Tickets app, with final instructions shared closer to matchday."
  },
  {
    question: "Can travel be arranged too?",
    answer:
      "Yes. Beyond Hospitality supports travel-related enquiries for guests who want premium trip planning alongside official match hospitality."
  }
];

const contactCards = [
  {
    eyebrow: "General enquiries",
    title: "UEFA Events SA",
    lines: ["Route de Geneve 46", "1260 Nyon", "Switzerland"],
    cta: "hospitality@uefa.ch",
    href: "mailto:hospitality@uefa.ch"
  },
  {
    eyebrow: "Travel and hospitality packages",
    title: "Official Hospitality Travel Programme",
    lines: ["Contact BEYOND Hospitality for premium travel experiences around the final in Budapest."],
    cta: "UCLF-enquiries@beyond-hospitality.com",
    href: "mailto:UCLF-enquiries@beyond-hospitality.com"
  },
  {
    eyebrow: "Official Hospitality newsletter",
    title: "Register your interest",
    lines: ["Join the list for launch windows, package news, and priority updates for UEFA final hospitality."],
    cta: "Go to hospitality.uefa.com",
    href: "https://hospitality.uefa.com/"
  }
];

const heroPoster =
  "https://editorial.uefa.com/resources/0293-1c5cd00a0980-0cf78196fc2e-1000/format/square1/artboard_1_20241118095203.png?imwidth=988";
const uefaLogo = "https://img.uefa.com/imgml/uefacom/elements/main-nav/uefa-logo-black.svg";
const uclBackdrop = "https://img.uefa.com/imgml/uefacom/ucl/social/og-default.jpg";
const heroVideoUrl =
  "https://www.uefa.com/news-media/video/029b-1e23c3a36859-84347638deda-1000--2025-uclf-hospitality-experience/";

const detailSections = [
  {
    id: "packages-detail",
    label: "Packages",
    title: "Your Official Hospitality experience",
    copy:
      "We offer a wide range of hospitality options, from lounges located just outside the stadium to private tables inside.",
    cta: "Explore packages",
    href: "https://www.uefa.com/uefachampionsleague/ticketing/hospitality/packages/",
    image:
      "https://editorial.uefa.com/resources/0293-1c4f0eaa8681-84557d0514fa-1000/format/square1/importedfromurl.png?imwidth=988",
    reverse: false
  },
  {
    id: "purchase-process",
    label: "Purchase process",
    title: "The purchase process, explained",
    copy:
      "Learn more about our purchase process, including legal documents, payment options, and delivery via the UEFA Mobile Tickets app.",
    cta: "See more",
    href: "https://www.uefa.com/uefachampionsleague/ticketing/hospitality/purchase-process/",
    image:
      "https://editorial.uefa.com/resources/0293-1c4f0f72748a-db92085ca754-1000/format/square1/fc_internazionale_v_manchester_city_fc_-_uefa_champions_league_final_2022_23_official_hospitality_club.jpeg?imwidth=988",
    reverse: true
  }
];

function ScrollLink({ href, children, className, onClick }) {
  return (
    <a
      className={className}
      href={href}
      onClick={(event) => {
        const id = href.replace("#", "");
        const target = document.getElementById(id);

        if (!target) {
          return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        if (onClick) {
          onClick();
        }
      }}
    >
      {children}
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const mobileNav = useMemo(
    () =>
      pageSections.map((item) => (
        <ScrollLink
          key={item.id}
          className="mobile-drawer__item"
          href={`#${item.id}`}
          onClick={() => setMenuOpen(false)}
        >
          {item.label}
        </ScrollLink>
      )),
    []
  );

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="topbar__brand" href="https://www.uefa.com/" target="_blank" rel="noreferrer">
          <img src={uefaLogo} alt="UEFA" />
        </a>

        <nav className="topbar__links" aria-label="UEFA global">
          <a href="https://www.uefa.com/" target="_blank" rel="noreferrer">
            All competitions
          </a>
          <a href="https://clubcompetitions-shop.com/" target="_blank" rel="noreferrer">
            Store
          </a>
          <a href="https://users.uefa.com/" target="_blank" rel="noreferrer">
            Log in
          </a>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span className="short" />
        </button>
      </header>

      {menuOpen ? (
        <aside className="mobile-drawer">
          <p className="mobile-drawer__label">UCL Hospitality</p>
          {mobileNav}
          <div className="mobile-drawer__footer">
            <a href="https://www.uefa.com/" target="_blank" rel="noreferrer">
              All competitions
            </a>
            <a href="https://clubcompetitions-shop.com/" target="_blank" rel="noreferrer">
              Store
            </a>
          </div>
        </aside>
      ) : null}

      <section
        className="competition-strip"
        style={{
          backgroundImage: `linear-gradient(rgba(6,16,42,.9), rgba(6,16,42,.94)), url(${uclBackdrop})`
        }}
      >
        <div className="competition-strip__inner">
          <h1 className="competition-strip__title">UEFA Champions League</h1>
          <nav className="competition-strip__nav" aria-label="Competition">
            {competitionNav.map((item) => (
              <a
                key={item}
                className={`competition-strip__link ${item === "Tickets" ? "is-active" : ""}`}
                href="https://www.uefa.com/uefachampionsleague/"
                target="_blank"
                rel="noreferrer"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <main className="page-content">
        <section
          className="hero-card"
          id="overview"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(3,10,25,.18), rgba(3,10,25,.72)), url(${heroPoster})`
          }}
        >
          <div className="hero-card__top">
            <div className="video-pill">2025 UCLF Hospitality Experience</div>
            <div className="video-meta">
              <span className="video-meta__dot" />
              <span>UEFA video player</span>
              <span>16:9</span>
            </div>
          </div>

          <div className="hero-card__body">
            <p className="hero-card__eyebrow">2026 UEFA Champions League final</p>
            <h2 className="hero-card__title">Official Hospitality</h2>
            <p className="hero-card__summary">
              Experience the most prestigious club competition in world football on Saturday, 30 May 2026, in Budapest.
            </p>
            <div className="hero-card__actions">
              <a className="button button--light" href={heroVideoUrl} target="_blank" rel="noreferrer">
                <span className="button__play">Play</span>
                <span>Watch experience</span>
              </a>
              <a className="button button--ghost" href="https://hospitality.uefa.com/" target="_blank" rel="noreferrer">
                Register interest
              </a>
            </div>
          </div>

          <div className="hero-card__footer">
            <div className="player-progress">
              <div className="player-progress__fill" />
            </div>
            <div className="player-footer-meta">
              <span>00:29</span>
              <span>HD</span>
            </div>
          </div>
        </section>

        <nav className="chip-nav" aria-label="Hospitality sections">
          {pageSections.map((item) => (
            <ScrollLink key={item.id} className="chip-nav__item" href={`#${item.id}`}>
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        <section className="statement-band">
          <p className="section-label">UEFA Champions League final</p>
          <h2 className="statement-band__title">Experience the 2026 final in the best setting</h2>
          <p className="statement-band__copy">
            Official hospitality packages are designed for guests who want premium seating, curated dining, and a polished final-match atmosphere from arrival to kick-off.
          </p>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <p className="section-label">Highlights</p>
            <h2 className="section-title">Big-match access, elevated</h2>
          </div>

          <div className="highlight-grid">
            {highlights.map((item) => (
              <article key={item.title} className="icon-card icon-card--dark">
                <img src={item.image} alt={item.title} loading="lazy" />
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        {detailSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={`feature-section ${section.reverse ? "feature-section--reverse" : ""}`}
          >
            <div className="feature-section__content">
              <p className="section-label">{section.label}</p>
              <h2 className="section-title">{section.title}</h2>
              <p className="section-copy">{section.copy}</p>
              <a className="text-link" href={section.href} target="_blank" rel="noreferrer">
                {section.cta}
              </a>
            </div>

            <div className="feature-section__media">
              <img src={section.image} alt={section.title} loading="lazy" />
            </div>
          </section>
        ))}

        <section className="content-section" id="packages">
          <div className="section-heading">
            <p className="section-label">Packages</p>
            <h2 className="section-title">Hospitality options for different hosting styles</h2>
            <p className="section-copy">
              From social lounges to private hosting formats, the single-page version keeps the package story accessible without leaving the page.
            </p>
          </div>

          <div className="package-grid">
            {packageCards.map((card) => (
              <article key={card.title} className="package-card">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="faqs">
          <div className="section-heading">
            <p className="section-label">FAQs</p>
            <h2 className="section-title">Helpful details before you enquire</h2>
          </div>

          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = index === openFaq;

              return (
                <article key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    className="faq-item__button"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen ? <p className="faq-item__answer">{item.answer}</p> : null}
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section" id="travel">
          <div className="section-heading">
            <p className="section-label">Travel</p>
            <h2 className="section-title">Travel support around the Budapest final</h2>
            <p className="section-copy">
              Guests interested in combined travel and hospitality arrangements can contact the Official Hospitality Travel Programme to plan a more complete final-weekend experience.
            </p>
          </div>

          <div className="travel-panel">
            <div>
              <h3>Beyond Hospitality</h3>
              <p>
                Dedicated support for premium travel experiences, from arrival planning to hospitality-led guest journeys tied to the final.
              </p>
            </div>
            <a className="button button--ghost button--dark" href="mailto:UCLF-enquiries@beyond-hospitality.com">
              Contact travel programme
            </a>
          </div>
        </section>

        <section className="content-section content-section--light">
          <div className="section-heading">
            <p className="section-label">Book with confidence</p>
            <h2 className="section-title">Trusted signals carried over from the original experience</h2>
          </div>

          <div className="trust-grid">
            {trustCards.map((item) => (
              <article key={item.title} className="icon-card icon-card--light">
                <img src={item.image} alt={item.title} loading="lazy" />
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="contact">
          <div className="section-heading">
            <p className="section-label">Contact</p>
            <h2 className="section-title">Direct routes for enquiries and registrations</h2>
            <p className="section-copy">
              The page closes with the same clear hospitality contact paths: UEFA for general support, Beyond Hospitality for travel, and the official registration route for updates.
            </p>
          </div>

          <div className="contact-grid">
            {contactCards.map((card) => (
              <article key={card.eyebrow} className="contact-card">
                <h3 className="contact-card__eyebrow">{card.eyebrow}</h3>
                <div className="contact-card__divider" />
                <p className="contact-card__title">{card.title}</p>
                {card.lines.map((line) => (
                  <p key={line} className="contact-card__line">
                    {line}
                  </p>
                ))}
                <a className="contact-card__link" href={card.href} target="_blank" rel="noreferrer">
                  {card.cta}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="purchase-panel">
          <div className="section-heading">
            <p className="section-label">Purchase flow</p>
            <h2 className="section-title">What the single-page app now covers</h2>
          </div>
          <ol className="purchase-steps">
            {purchaseSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
