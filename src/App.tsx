import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  CORE_SERVICES,
  FACTS,
  OPENING_HOURS,
  PageId,
  SERVICE_AREAS,
  SERVICES,
  SITE_INFO,
  WHY_TRUST,
  WORKFLOW_STEPS,
} from './data/plumbing';
import { QuoteForm } from './components/QuoteForm';
import { ReviewsCarousel } from './components/ReviewsCarousel';

const VALID_PAGES: PageId[] = ['home', 'services', 'contact'];

function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(cleaned) ? cleaned : 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home'
  );
  const [selectedService, setSelectedService] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pendingScrollTarget = useRef<string | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const wasMenuOpenRef = useRef<boolean>(false);

  const scrollToTarget = useCallback((targetId?: string | null) => {
    if (typeof window === 'undefined') return;
    if (targetId) {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  const navigateTo = useCallback(
    (nextPage: PageId, scrollTargetId?: string) => {
      setMenuOpen(false);
      if (typeof window !== 'undefined') {
        const targetHash = `#${nextPage}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }
      if (nextPage === page) {
        scrollToTarget(scrollTargetId);
      } else {
        pendingScrollTarget.current = scrollTargetId ?? null;
        setPage(nextPage);
      }
    },
    [page, scrollToTarget]
  );

  useEffect(() => {
    const target = pendingScrollTarget.current;
    pendingScrollTarget.current = null;
    scrollToTarget(target);
  }, [page, scrollToTarget]);

  const handleRequestServiceQuote = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      navigateTo('contact', 'quote-form');
    },
    [navigateTo]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parsePageFromHash(window.location.hash);
      setPage(next);
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        menuToggleRef.current?.focus();
      }
      document.body.style.overflow = '';
      return;
    }

    wasMenuOpenRef.current = true;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      drawerCloseRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (targets.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [page]);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
          >
            <img
              src={SITE_INFO.logoImage}
              alt={SITE_INFO.businessName}
              className="brand-logo"
              width={202}
              height={36}
            />
          </a>

          <button
            ref={menuToggleRef}
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="site-drawer"
        className={`drawer-root${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />

        <div className="drawer-panel">
          <div className="drawer-head">
            <a
              className="brand"
              href="#home"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
            >
              <img
                src={SITE_INFO.logoImage}
                alt={SITE_INFO.businessName}
                className="brand-logo"
                width={202}
                height={36}
                loading="lazy"
                decoding="async"
              />
            </a>
            <button
              ref={drawerCloseRef}
              type="button"
              className="drawer-close"
              aria-label="Close menu"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <nav className="drawer-nav" aria-label="Main">
            <a
              href="#home"
              tabIndex={menuOpen ? 0 : -1}
              aria-current={page === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
            >
              Home
            </a>
            <a
              href="#services"
              tabIndex={menuOpen ? 0 : -1}
              aria-current={page === 'services' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('services');
              }}
            >
              Services
            </a>
            <a
              href="#home"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home', 'process');
              }}
            >
              Our Process
            </a>
            <a
              href="#home"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home', 'about');
              }}
            >
              About Us
            </a>
            <a
              href="#contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact', 'quote-form');
              }}
            >
              Get a Quote
            </a>
            <a
              href="#contact"
              tabIndex={menuOpen ? 0 : -1}
              aria-current={page === 'contact' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
            >
              Contact Us
            </a>
          </nav>
        </div>
      </div>

      <main>
        {page === 'home' && (
          <div>
            <section className="hero">
              <div className="hero-media">
                {/* Hero uses fetchPriority="high" + explicit dimensions; secondary images use loading="lazy" (export local photos as compressed WebP/AVIF ~100-250KB). */}
                <img
                  src={SITE_INFO.heroImage}
                  alt={SITE_INFO.heroImageAlt}
                  width={941}
                  height={1672}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="hero-copy wrap">
                <p className="eyebrow">{SITE_INFO.trustBadge}</p>
                <h1>Plumbing &amp; heating done right the first time.</h1>
                <p className="lead">{SITE_INFO.description}</p>
                <div className="cta">
                  <a className="btn btn-primary" href={SITE_INFO.phoneHref}>
                    Call now
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contact', 'quote-form');
                    }}
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </section>

            <div className="strip">
              <div className="wrap">
                <ul className="facts">
                  {FACTS.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>

              <div className="ticker" aria-label="Plumbing and heating services">
                <div className="ticker-track">
                  <ul className="ticker-group">
                    {[...CORE_SERVICES, ...SERVICES.map((s) => s.name)].map((name) => (
                      <li key={name} className="ticker-entry">
                        <a
                          className="ticker-item"
                          href="#contact"
                          onClick={(e) => {
                            e.preventDefault();
                            handleRequestServiceQuote(name);
                          }}
                        >
                          {name}
                        </a>
                        <span className="ticker-sep" aria-hidden="true">
                          /
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="ticker-group" aria-hidden="true">
                    {[...CORE_SERVICES, ...SERVICES.map((s) => s.name)].map((name) => (
                      <li key={`${name}-dup`} className="ticker-entry">
                        <a
                          className="ticker-item"
                          href="#contact"
                          tabIndex={-1}
                          onClick={(e) => {
                            e.preventDefault();
                            handleRequestServiceQuote(name);
                          }}
                        >
                          {name}
                        </a>
                        <span className="ticker-sep" aria-hidden="true">
                          /
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <section className="band">
              <div className="wrap">
                <p className="eyebrow">Services</p>
                <h2>What we fix and fit</h2>
                <p className="intro">
                  {CORE_SERVICES.join(' · ')}. From a dripping tap to a full central
                  heating installation across {SITE_INFO.serviceAreaSummary}.
                </p>
                <p className="services-exp">10+ years experience</p>
                <ul className="service-cards-grid">
                  {SERVICES.map((service, index) => (
                    <li
                      key={service.id}
                      className="service-card"
                      data-reveal=""
                    >
                      <div className="service-card-top">
                        <span className="service-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                      </div>
                      <button
                        type="button"
                        className="service-quote-link"
                        onClick={() => handleRequestServiceQuote(service.name)}
                      >
                        Request quote
                        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="more">
                  <a
                    className="btn btn-dark"
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('services');
                    }}
                  >
                    See all services
                  </a>
                </div>
              </div>
            </section>

            <section className="band alt" id="process">
              <div className="wrap">
                <p className="eyebrow">How a job runs</p>
                <h2>Three steps, no surprises</h2>
                <ol className="steps">
                  {WORKFLOW_STEPS.map((step) => (
                    <li key={step.title} data-reveal="">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section className="band" id="reviews">
              <div className="wrap" data-reveal="">
                <ReviewsCarousel />
              </div>
            </section>

            <section className="band alt" id="about">
              <div className="wrap">
                <p className="eyebrow">About {SITE_INFO.businessName}</p>
                <h2>Local team, clear standards</h2>
                <p className="intro">{SITE_INFO.description}</p>
                <div className="why">
                  {WHY_TRUST.map((item) => (
                    <div key={item.title} data-reveal="">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="callout">
              <div className="wrap">
                <h2>Something leaking or boiler down?</h2>
                <div className="cta">
                  <a className="btn btn-primary" href={SITE_INFO.phoneHref}>
                    Call now
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contact', 'quote-form');
                    }}
                  >
                    Request a quote
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {page === 'services' && (
          <div>
            <section className="pagehead">
              <div className="wrap">
                <p className="eyebrow">Services</p>
                <h1>What we fix and fit</h1>
                <p>
                  {CORE_SERVICES.join(' · ')}. {SITE_INFO.description}
                </p>
                <p className="services-exp">10+ years experience</p>
              </div>
            </section>

            <section className="band">
              <div className="wrap">
                <ul className="service-cards-grid service-cards-flush">
                  {SERVICES.map((service, index) => (
                    <li
                      key={service.id}
                      className="service-card"
                      data-reveal=""
                    >
                      <div className="service-card-top">
                        <span className="service-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                      </div>
                      <button
                        type="button"
                        className="service-quote-link"
                        onClick={() => handleRequestServiceQuote(service.name)}
                      >
                        Request quote
                        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="callout">
              <div className="wrap">
                <h2>Need one of these done?</h2>
                <div className="cta">
                  <a className="btn btn-primary" href={SITE_INFO.phoneHref}>
                    Call now
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contact', 'quote-form');
                    }}
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {page === 'contact' && (
          <div>
            <section className="pagehead">
              <div className="wrap">
                <p className="eyebrow">Contact us</p>
                <h1>Tell us what is leaking</h1>
                <p>
                  Call for emergencies. For everything else, request a written quote below
                  or message us and we reply the same day.
                </p>
                <div className="cta">
                  <a className="btn btn-primary" href={SITE_INFO.phoneHref}>
                    Call now
                  </a>
                </div>
              </div>
            </section>

            <section className="band" id="quote-form">
              <div className="wrap two">
                <QuoteForm
                  selectedService={selectedService}
                  onServiceChange={setSelectedService}
                />

                <div>
                  <h2>Get in touch</h2>
                  <dl className="details">
                    <div>
                      <dt>Business</dt>
                      <dd>{SITE_INFO.businessName}</dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd>
                        <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                      </dd>
                    </div>
                    <div>
                      <dt>Address</dt>
                      <dd>{SITE_INFO.address}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <section className="band alt">
              <div className="wrap two">
                <div>
                  <h2>Opening hours</h2>
                  <table>
                    <tbody>
                      {OPENING_HOURS.map((row) => (
                        <tr key={row.day}>
                          <th scope="row">{row.day}</th>
                          <td className={row.emergency ? 'em' : undefined}>{row.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h2>Where we work</h2>
                  <p className="intro intro-spaced">
                    Covering {SITE_INFO.serviceAreaSummary}. Not listed? Call us, we
                    often travel further for larger jobs.
                  </p>
                  <ul className="areas">
                    {SERVICE_AREAS.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="nk-footer" aria-label="Site footer">
        <div className="nk-footer__container">
          <div className="nk-footer__grid">
            {/* Brand & Service Area */}
            <div className="nk-brand">
              <div className="nk-brand__header">
                <div className="nk-brand__mark" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2.5C12 2.5 7 8.2 7 13C7 15.7614 9.23858 18 12 18C14.7614 18 17 15.7614 17 13C17 8.2 12 2.5 12 2.5Z"
                      stroke="#C2592B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 18V21.5M8.5 21.5H15.5"
                      stroke="#1B1A18"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 10.5C12 10.5 10.2 12.4 10.2 13.8C10.2 14.7941 11.0059 15.6 12 15.6C12.9941 15.6 13.8 14.7941 13.8 13.8C13.8 12.4 12 10.5 12 10.5Z"
                      fill="#C2592B"
                    />
                  </svg>
                </div>
                <h2 className="nk-brand__name">
                  Neil Keigher - Plumbing &amp; Heating Ltd.
                </h2>
              </div>

              <p className="nk-brand__desc">
                Specialists in all aspects of domestic gas &amp; renewables including
                installation, service &amp; repair. Heating &amp; Plumbing. Boiler
                breakdown covering Manchester, Oldham, Saddleworth &amp; Tameside.
              </p>

              <div className="nk-service-area">
                <svg
                  className="nk-service-area__icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div>
                  <span className="nk-service-area__label">Service Area</span>
                  <p className="nk-service-area__text">
                    Manchester, Oldham, Saddleworth, Tameside &amp; Mossley
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav aria-label="Footer navigation">
              <h3 className="nk-col__title">Navigation</h3>
              <ul className="nk-nav__list">
                <li>
                  <a
                    className="nk-nav__link"
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home');
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    className="nk-nav__link"
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('services');
                    }}
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    className="nk-nav__link"
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home', 'process');
                    }}
                  >
                    Our Process
                  </a>
                </li>
                <li>
                  <a
                    className="nk-nav__link"
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home', 'about');
                    }}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    className="nk-nav__link"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contact', 'quote-form');
                    }}
                  >
                    Get a Quote
                  </a>
                </li>
                <li>
                  <a
                    className="nk-nav__link"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contact');
                    }}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>

            {/* Contact & Location */}
            <div className="nk-contact">
              <div>
                <h3 className="nk-col__title">Contact &amp; Location</h3>
                <div className="nk-phone-block">
                  <a
                    className="nk-phone__link"
                    href={SITE_INFO.phoneHref}
                    aria-label={`Call ${SITE_INFO.phoneDisplay}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    className="nk-btn nk-btn--whatsapp"
                    href={`https://wa.me/${SITE_INFO.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12.031 2C6.508 2 2.031 6.477 2.031 12C2.031 13.763 2.492 15.485 3.368 17.002L2 22L7.125 20.656C8.597 21.456 10.285 21.999 12.031 21.999C17.554 21.999 22.031 17.522 22.031 12C22.031 6.477 17.554 2 12.031 2ZM17.849 16.124C17.606 16.809 16.432 17.434 15.887 17.516C15.388 17.59 14.742 17.621 14.041 17.398C13.61 17.261 13.058 17.079 12.357 16.776C9.392 15.495 7.456 12.507 7.308 12.31C7.16 12.113 6.103 10.708 6.103 9.254C6.103 7.8 6.865 7.086 7.136 6.79C7.407 6.494 7.727 6.42 7.924 6.42C8.121 6.42 8.318 6.422 8.49 6.431C8.672 6.44 8.916 6.362 9.157 6.942C9.403 7.534 9.994 8.988 10.068 9.136C10.142 9.284 10.191 9.456 10.093 9.653C9.994 9.85 9.945 9.973 9.797 10.146C9.649 10.318 9.486 10.531 9.353 10.664C9.205 10.812 9.051 10.972 9.223 11.268C9.395 11.564 9.989 12.533 10.868 13.317C11.997 14.324 12.95 14.636 13.246 14.784C13.542 14.932 13.714 14.907 13.887 14.71C14.059 14.513 14.626 13.847 14.823 13.551C15.02 13.255 15.217 13.304 15.488 13.403C15.759 13.502 17.213 14.217 17.509 14.365C17.805 14.513 18.002 14.587 18.076 14.71C18.15 14.833 18.15 15.439 17.849 16.124Z" />
                    </svg>
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="nk-address-block">
                <address className="nk-address__text">
                  {SITE_INFO.address}
                </address>
                <a
                  className="nk-btn nk-btn--maps"
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>View on Maps</span>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div>
              <h3 className="nk-col__title">Business Hours</h3>
              <div className="nk-hours-card">
                <div className="nk-hours__list">
                  <div className="nk-hours__row">
                    <span className="nk-hours__day">Monday to Friday</span>
                    <span className="nk-hours__time">7:00 am – 6:00 pm</span>
                  </div>
                  <div className="nk-hours__row">
                    <span className="nk-hours__day">Saturday</span>
                    <span className="nk-hours__time">8:00 am – 4:00 pm</span>
                  </div>
                  <div className="nk-hours__row">
                    <span className="nk-hours__day">Sunday</span>
                    <span className="nk-hours__time">Emergencies only</span>
                  </div>
                </div>

                <div className="nk-hours__emergency">
                  <span className="nk-hours__emergency-label">
                    <span className="nk-pulse-dot" aria-hidden="true" />
                    Emergency line
                  </span>
                  <span className="nk-hours__emergency-time">24 hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="nk-footer__bottom">
            <p className="nk-footer__copyright">
              &copy; 2026 Neil Keigher - Plumbing &amp; Heating Ltd. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
