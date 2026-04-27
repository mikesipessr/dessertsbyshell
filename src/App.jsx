import { useEffect, useRef, useState } from 'react'
import './App.css'

// ============== Placeholder content (Shell to replace) ==============
// TODO: Replace with real client testimonials.
const testimonials = [
  {
    quote:
      "Shell made the most beautiful sugar cookies for my daughter's birthday — every guest asked where I got them. They tasted as good as they looked!",
    name: 'Placeholder Name',
    role: 'Birthday Party Host',
    rating: 5,
  },
  {
    quote:
      'The cake was a showstopper. Detail, flavor, presentation — all perfect. Shell brought our vision to life better than we imagined.',
    name: 'Placeholder Name',
    role: 'Wedding Shower',
    rating: 5,
  },
  {
    quote:
      'I order from Desserts by Shell every holiday now. Reliable, gorgeous, and always a hit with the family.',
    name: 'Placeholder Name',
    role: 'Repeat Customer',
    rating: 5,
  },
]

// TODO: Replace with real starting prices.
const pricing = [
  {
    title: 'Sugar Cookies',
    starting: '$XX',
    unit: 'per dozen',
    features: [
      'Hand-iced custom designs',
      'Themed sets & color palettes',
      '12-cookie minimum',
      'Individually wrapped option',
    ],
  },
  {
    title: 'Cupcakes',
    starting: '$XX',
    unit: 'per dozen',
    featured: true,
    features: [
      'Single or mixed flavors',
      'Custom buttercream colors',
      'Toppers & themed designs',
      'Mini cupcakes available',
    ],
  },
  {
    title: 'Custom Cakes',
    starting: '$XX',
    unit: 'and up',
    features: [
      'Round, sheet, or tiered',
      'Buttercream or fondant',
      'Custom toppers & decor',
      'Sized for any guest count',
    ],
  },
]

// TODO: Confirm answers with Shell.
const faqs = [
  {
    q: 'How far in advance should I order?',
    a: 'At least 2 weeks of lead time is recommended, and 4+ weeks for tiered cakes or large orders. Holiday weekends book up fast — reach out as early as possible.',
  },
  {
    q: 'How does pickup work?',
    a: 'All orders are pickup-only from the home bakery. You\'ll get an exact address and pickup window once your order is confirmed.',
  },
  {
    q: 'Do you offer gluten-free or allergy-friendly options?',
    a: 'Limited gluten-free options are available on request. The kitchen handles wheat, dairy, eggs, and nuts, so it is not allergen-free — please reach out to discuss.',
  },
  {
    q: 'Is a deposit required?',
    a: 'Yes — a 50% non-refundable deposit secures your date. The remaining balance is due at pickup.',
  },
  {
    q: 'Can you match a theme or inspiration photo?',
    a: 'Absolutely! Send any inspiration photos with your inquiry and we will design something custom in that style.',
  },
  {
    q: 'What flavors do you offer?',
    a: 'Classic vanilla, rich chocolate, lemon, almond, red velvet, and seasonal specials. Custom flavor combinations are welcome — just ask.',
  },
]

// ============== Image catalog ==============
// Friendly category tags drive the portfolio filter. ShellCover.jpg is the hero.
const portfolio = [
  { src: '/images/518251416_122096995550946367_8828326621457994404_n.jpg', title: 'Hand-Iced Cookies', category: 'cookies' },
  { src: '/images/518291383_122096997464946367_1260387082819749432_n.jpg', title: 'Custom Sugar Cookies', category: 'cookies' },
  { src: '/images/518936982_122096997452946367_2410151245491028372_n.jpg', title: 'Decorated Set', category: 'cookies' },
  { src: '/images/541014097_122122526636946367_6197983429128698213_n.jpg', title: 'Themed Cupcakes', category: 'cupcakes' },
  { src: '/images/571243026_122137517786946367_1270031855237054798_n.jpg', title: 'Celebration Cake', category: 'cakes' },
  { src: '/images/572799519_122136815558946367_939599708261746268_n.jpg', title: 'Frosted Cupcakes', category: 'cupcakes' },
  { src: '/images/574572413_122137518164946367_4072407757655065120_n.jpg', title: 'Custom Cake', category: 'cakes' },
  { src: '/images/582444084_122141607038946367_3826817685767437660_n.jpg', title: 'Sugar Cookie Set', category: 'cookies' },
  { src: '/images/597187424_122146206734946367_3667586413089486214_n.jpg', title: 'Holiday Cookies', category: 'cookies' },
  { src: '/images/598251900_122148515990946367_6275815910176603501_n.jpg', title: 'Layered Cake', category: 'cakes' },
  { src: '/images/598283205_122147254076946367_414642312898877544_n.jpg', title: 'Cupcake Bouquet', category: 'cupcakes' },
  { src: '/images/600972016_122149529774946367_3534351328670969351_n.jpg', title: 'Iced Cookie Set', category: 'cookies' },
  { src: '/images/603793698_122149555790946367_941703275643368085_n.jpg', title: 'Birthday Cookies', category: 'cookies' },
  { src: '/images/604762436_122149553864946367_971612712702484549_n.jpg', title: 'Cookie Platter', category: 'cookies' },
  { src: '/images/627861565_122159072498946367_3594039120915482443_n.jpg', title: 'Decorated Cupcakes', category: 'cupcakes' },
  { src: '/images/627865201_122159072486946367_2771746247964427381_n.jpg', title: 'Frosted Treats', category: 'cupcakes' },
  { src: '/images/645580076_122163612344946367_4817969635204446998_n.jpg', title: 'Custom Cake Design', category: 'cakes' },
  { src: '/images/662584704_122169552326946367_8855728159451001_n.jpg', title: 'Themed Cookie Set', category: 'cookies' },
  { src: '/images/663289944_122169552260946367_4010139194727080745_n.jpg', title: 'Decorated Cookies', category: 'cookies' },
  { src: '/images/666612053_122169552416946367_4240803476817520687_n.jpg', title: 'Specialty Cookies', category: 'cookies' },
  { src: '/images/671655708_122171575688946367_8944917991094962464_n.jpg', title: 'Detailed Cookies', category: 'cookies' },
  { src: '/images/673730291_122171575814946367_8206578650922861634_n.jpg', title: 'Cookie Collection', category: 'cookies' },
]

const HERO = '/images/ShellCover.jpg'

// ============== Scroll-reveal ==============
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// ============== Decorative SVGs ==============
function IcingDrip({ fill = 'var(--cream)', flip = false }) {
  return (
    <svg
      className={`icing-drip ${flip ? 'flip' : ''}`}
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,0 L0,30 Q40,30 50,40 Q60,52 80,52 Q100,52 110,40 Q120,30 160,30 Q200,30 215,46 Q230,58 255,58 Q280,58 295,42 Q310,30 350,30 Q390,30 410,48 Q430,60 455,58 Q480,55 495,40 Q510,30 545,30 Q580,30 600,50 Q620,58 640,55 Q660,50 675,38 Q690,30 720,30 Q750,30 770,48 Q790,58 810,56 Q830,52 845,40 Q860,30 895,30 Q930,30 950,50 Q970,58 990,55 Q1010,50 1025,38 Q1040,30 1075,30 Q1110,30 1130,48 Q1150,58 1170,56 Q1190,52 1205,40 Q1220,30 1255,30 Q1290,30 1310,48 Q1330,58 1355,56 Q1380,52 1395,38 Q1410,30 1440,30 L1440,0 Z"
      />
    </svg>
  )
}

function Sparkle({ size = 14, color = 'var(--gold-bright)', className = '' }) {
  return (
    <svg
      className={`sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12 0 L13.5 9 L22 12 L13.5 14.5 L12 24 L10.5 14.5 L2 12 L10.5 9 Z" />
    </svg>
  )
}

function Whisk({ className = '', color = 'var(--gold-bright)' }) {
  return (
    <svg
      className={className}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      aria-hidden="true"
    >
      <line x1="30" y1="6" x2="30" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="30" cy="38" rx="14" ry="18" stroke={color} strokeWidth="1.4" />
      <ellipse cx="30" cy="38" rx="9" ry="18" stroke={color} strokeWidth="1.4" />
      <ellipse cx="30" cy="38" rx="14" ry="9" stroke={color} strokeWidth="1.4" />
      <circle cx="30" cy="6" r="3" fill={color} />
    </svg>
  )
}

function Stars({ n = 5 }) {
  return (
    <div className="stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2 L15 9 L22 10 L17 15 L18.5 22 L12 18.5 L5.5 22 L7 15 L2 10 L9 9 Z" />
        </svg>
      ))}
    </div>
  )
}

// ============== Tiny path router ==============
const pathToPage = (p) => {
  const trimmed = (p || '/').replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed || 'home'
}
const pageToPath = (p) => (p === 'home' ? '/' : `/${p}`)

function usePage(initialUrl) {
  const get = () => {
    if (typeof window === 'undefined') return pathToPage(initialUrl)
    return pathToPage(window.location.pathname)
  }
  const [page, setPage] = useState(get)
  useEffect(() => {
    const onPop = () => setPage(pathToPage(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = (p) => {
    const path = pageToPath(p)
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
      setPage(p)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }
  return [page, go]
}

// onClick handler factory for real <a href> links that route client-side.
const navHandler = (go, p) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return
  e.preventDefault()
  go(p)
}

// ============== Nav ==============
function Nav({ page, go }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])
  const link = (id, label) => (
    <a
      href={pageToPath(id)}
      className={`nav-link ${page === id ? 'active' : ''}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return
        e.preventDefault()
        go(id)
        setOpen(false)
      }}
    >
      {label}
    </a>
  )
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="logo" href="/" onClick={navHandler(go, 'home')}>
            <div className="logo-mark">S</div>
            <div className="logo-text">
              <span className="logo-script">Desserts by Shell</span>
              <span className="logo-sub">Custom · Baked With Love</span>
            </div>
          </a>
          <nav className={`nav-links ${open ? 'open' : ''}`}>
            {link('home', 'Home')}
            {link('portfolio', 'Portfolio')}
            {link('contact', 'Contact')}
            <a
              className="btn btn-gold nav-cta"
              href={pageToPath('contact')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return
                e.preventDefault()
                go('contact')
                setOpen(false)
              }}
            >
              Order Now <span className="btn-arrow">→</span>
            </a>
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </header>
      <div
        className={`nav-backdrop ${open ? 'show' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    </>
  )
}

// ============== Home ==============
function Home({ go }) {
  const featured = portfolio.slice(0, 8)
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">Home Bakery · Custom Orders</span>
            <h1>
              Sweetness
              <span className="script">crafted just for you</span>
            </h1>
            <p className="hero-tagline">
              Hand-decorated sugar cookies, dreamy cupcakes, and showstopping
              cakes — baked from scratch in small batches for the moments that
              matter most.
            </p>
            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => go('portfolio')}>
                View the Portfolio <span className="btn-arrow">→</span>
              </button>
              <button className="btn btn-outline" onClick={() => go('contact')}>
                Place an Order
              </button>
            </div>
          </div>
          <div className="hero-image-wrap">
            <div className="hero-image-inner">
              <img className="hero-image" src={HERO} alt="Shell baking in her kitchen" />
              <div className="hero-image-frame" />
            </div>
          </div>
        </div>
        <div className="hero-scroll">Scroll</div>
      </section>

      {/* Specialties */}
      <section className="section specialties">
        <Sparkle className="deco-sparkle deco-1" size={18} />
        <Sparkle className="deco-sparkle deco-2" size={12} />
        <Whisk className="deco-whisk" color="rgba(201, 162, 74, 0.18)" />
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">What I Bake</span>
              <h2>
                Three sweet <span className="script">specialties</span>
              </h2>
              <p>
                Every order is custom-made and tailored to your event. From
                intimate gatherings to grand celebrations.
              </p>
            </div>
          </Reveal>
          <div className="specialty-grid">
            <Reveal delay={0}>
              <Specialty
                img={portfolio.find((p) => p.category === 'cookies').src}
                titleTop="Custom"
                titleMain="Sugar Cookies"
                text="Buttery, hand-iced sugar cookies in any shape, theme, or color palette. Perfect for parties, favors, and gifts."
              />
            </Reveal>
            <Reveal delay={120}>
              <Specialty
                img={portfolio.find((p) => p.category === 'cupcakes').src}
                titleTop="Decadent"
                titleMain="Cupcakes"
                text="Moist, flavorful cupcakes with silky buttercream — single-flavor batches or curated assortments."
              />
            </Reveal>
            <Reveal delay={240}>
              <Specialty
                img={portfolio.find((p) => p.category === 'cakes').src}
                titleTop="Showstopping"
                titleMain="Custom Cakes"
                text="Birthday, baby shower, anniversary — beautifully designed cakes built around your story."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section pricing">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Pricing</span>
              <h2>
                Sweet treats for <span className="script">every budget</span>
              </h2>
              <p>
                Starting prices below — final pricing depends on design
                complexity, quantity, and detail. Custom quotes provided with
                every inquiry.
              </p>
            </div>
          </Reveal>
          <div className="price-grid">
            {pricing.map((tier, i) => (
              <Reveal key={tier.title} delay={i * 100}>
                <div className={`price-card ${tier.featured ? 'featured' : ''}`}>
                  {tier.featured && <span className="price-tag">Most Popular</span>}
                  <h3>{tier.title}</h3>
                  <div className="price-amount">
                    <span className="price-prefix">Starting at</span>
                    <span className="price-value">{tier.starting}</span>
                    <span className="price-unit">{tier.unit}</span>
                  </div>
                  <ul className="price-features">
                    {tier.features.map((f) => (
                      <li key={f}>
                        <span className="check">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={tier.featured ? 'btn btn-gold' : 'btn btn-outline'}
                    onClick={() => go('contact')}
                  >
                    Get a Quote
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="price-note">
              * All orders require a 50% non-refundable deposit to secure your date.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="section story">
        <div className="container">
          <div className="story-grid">
            <Reveal>
              <div className="story-img-wrap">
                <div className="story-deco tl" />
                <div className="story-deco br" />
                <img
                  src={portfolio[7].src}
                  alt="Behind the bakery"
                />
              </div>
            </Reveal>
            <Reveal delay={120}><div>
              <span className="eyebrow">The Story</span>
              <h2>
                Baked from a place of <span className="script">passion</span>
              </h2>
              <p>
                Hi, I'm Shell — the heart and the hands behind every order.
                Desserts by Shell started in my home kitchen with a love for
                detail, color, and creating sweet moments people remember.
              </p>
              <p>
                Every cookie is iced by hand, every cupcake is piped to order,
                and every cake is built from scratch. No two orders are ever
                quite the same — that's the magic.
              </p>
              <div className="story-stats">
                <div>
                  <div className="stat-num">
                    500<span className="accent">+</span>
                  </div>
                  <div className="stat-label">Orders Baked</div>
                </div>
                <div>
                  <div className="stat-num">
                    100<span className="accent">%</span>
                  </div>
                  <div className="stat-label">Made From Scratch</div>
                </div>
                <div>
                  <div className="stat-num">
                    1<span className="accent">/1</span>
                  </div>
                  <div className="stat-label">Custom Designs</div>
                </div>
              </div>
            </div></Reveal>
          </div>
        </div>
      </section>

      {/* Featured gallery */}
      <section className="section featured">
        <Sparkle className="deco-sparkle dark deco-1" size={16} color="var(--gold-bright)" />
        <Sparkle className="deco-sparkle dark deco-2" size={10} color="var(--gold-bright)" />
        <Sparkle className="deco-sparkle dark deco-3" size={20} color="var(--gold-bright)" />
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>
                Featured Work
              </span>
              <h2>
                A taste of the <span className="script">portfolio</span>
              </h2>
              <p>A handful of recent favorites — see the full gallery for more.</p>
            </div>
          </Reveal>
          <div className="featured-grid">
            {featured.map((item, i) => (
              <Reveal key={item.src} delay={i * 60}>
                <div
                  className="featured-tile"
                  onClick={() => go('portfolio')}
                >
                  <img src={item.src} alt={item.title} loading="lazy" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="featured-cta">
              <button className="btn btn-gold" onClick={() => go('portfolio')}>
                See Full Portfolio <span className="btn-arrow">→</span>
              </button>
            </div>
          </Reveal>
        </div>
        <IcingDrip fill="var(--cream)" />
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <Sparkle className="deco-sparkle deco-1" size={14} />
        <Sparkle className="deco-sparkle deco-2" size={18} />
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Kind Words</span>
              <h2>
                Loved by every <span className="script">sweet tooth</span>
              </h2>
              <p>Real reviews from happy clients — the best part of the job.</p>
            </div>
          </Reveal>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 120}>
                <figure className="testimonial">
                  <div className="quote-mark">"</div>
                  <Stars n={t.rating} />
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">How It Works</span>
              <h2>
                From first message to <span className="script">last bite</span>
              </h2>
            </div>
          </Reveal>
          <div className="process-grid">
            {[
              ['01', 'Reach Out', 'Tell me about your event, theme, colors, and date.'],
              ['02', 'Design', 'We collaborate on flavors, designs, and the perfect look.'],
              ['03', 'Baked Fresh', 'Hand-baked and decorated in small batches just for you.'],
              ['04', 'Pickup', 'Pick up beautifully packaged treats ready to be enjoyed.'],
            ].map(([n, title, text], i) => (
              <Reveal key={n} delay={i * 100}>
                <Step n={n} title={title} text={text} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq">
        <div className="container faq-container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Frequently Asked</span>
              <h2>
                Got <span className="script">questions?</span>
              </h2>
              <p>The most common ones, answered. Don't see yours? Just ask.</p>
            </div>
          </Reveal>
          <div className="faq-list">
            {faqs.map((item, i) => (
              <Reveal key={i} delay={i * 60}>
                <FaqItem q={item.q} a={item.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-tight">
        <div className="container">
          <div className="cta-banner">
            <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>
              Let's Bake Together
            </span>
            <h2>
              Have a date <span className="script">in mind?</span>
            </h2>
            <p>
              Custom orders book up quickly — reach out at least two weeks in
              advance to lock in your date.
            </p>
            <button className="btn btn-gold" onClick={() => go('contact')}>
              Start Your Order <span className="btn-arrow">→</span>
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

function Specialty({ img, titleTop, titleMain, text }) {
  return (
    <div className="specialty">
      <div className="specialty-img">
        <img src={img} alt={titleMain} loading="lazy" />
      </div>
      <div className="specialty-body">
        <h3>
          <span className="script">{titleTop}</span>
          {titleMain}
        </h3>
        <p>{text}</p>
      </div>
    </div>
  )
}

function Step({ n, title, text }) {
  return (
    <div className="process-step">
      <div className="process-num">{n}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button
        className="faq-q"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="faq-toggle">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-a">
        <p>{a}</p>
      </div>
    </div>
  )
}

// ============== Portfolio ==============
function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const items =
    filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter)

  useEffect(() => {
    if (lightbox) {
      const onKey = (e) => e.key === 'Escape' && setLightbox(null)
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', onKey)
      }
    }
  }, [lightbox])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Gallery</span>
          <h1>
            Past creations,
            <span className="script">future inspiration</span>
          </h1>
          <p>
            A collection of favorites from across the years — cookies, cupcakes,
            and cakes designed for every kind of celebration.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters">
            {[
              ['all', 'All'],
              ['cookies', 'Sugar Cookies'],
              ['cupcakes', 'Cupcakes'],
              ['cakes', 'Cakes'],
            ].map(([key, label]) => (
              <button
                key={key}
                className={`filter ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="gallery">
            {items.map((item) => (
              <div
                key={item.src}
                className="gallery-item"
                onClick={() => setLightbox(item)}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span>{item.category}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button
            className="lightbox-close"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox(null)
            }}
            aria-label="Close"
          >
            ✕
          </button>
          <img src={lightbox.src} alt={lightbox.title} />
        </div>
      )}
    </>
  )
}

// ============== Contact ==============
function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Sugar Cookies',
    date: '',
    details: '',
  })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Send via mailto so the inquiry lands in Shell's inbox without a backend.
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0APhone: ${form.phone}%0D%0AOrder Type: ${form.type}%0D%0AEvent Date: ${form.date}%0D%0A%0D%0ADetails:%0D%0A${form.details}`
    window.location.href = `mailto:hello@dessertsbyshell.com?subject=New%20Order%20Inquiry%20-%20${encodeURIComponent(form.name)}&body=${body}`
    setSubmitted(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Let's Connect</span>
          <h1>
            Tell me about
            <span className="script">your sweet idea</span>
          </h1>
          <p>
            Share your event details and I'll get back to you within 24 hours
            with a quote and design ideas.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-info">
              <h3>Reach out directly</h3>
              <p>
                I love hearing about new projects. Send a note any way you
                like — email, phone, or DM.
              </p>
              <ul className="contact-list">
                <li>
                  <div className="contact-icon">✉</div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:hello@dessertsbyshell.com">
                      <span>hello@dessertsbyshell.com</span>
                    </a>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">☎</div>
                  <div>
                    <strong>Phone</strong>
                    <span>By appointment</span>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">⌂</div>
                  <div>
                    <strong>Based In</strong>
                    <span>Home bakery — local pickup</span>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">⏱</div>
                  <div>
                    <strong>Lead Time</strong>
                    <span>2+ weeks recommended</span>
                  </div>
                </li>
              </ul>
              <div className="socials">
                <a
                  className="social-btn"
                  href="https://www.instagram.com/dessertsbyshell/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  className="social-btn"
                  href="https://www.facebook.com/DessertsByShell"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.3-1.5 1.6-1.5H17V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10.5H8v3h2.5V21h3z" />
                  </svg>
                </a>
                {/* TODO: replace href with Shell's real TikTok URL */}
                <a
                  className="social-btn"
                  href="#"
                  aria-label="TikTok"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.5 2h-3v13.2c0 1.5-1.2 2.7-2.7 2.7s-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7c.3 0 .6 0 .9.1V9.5c-.3 0-.6-.1-.9-.1-3.2 0-5.7 2.6-5.7 5.7S7.6 21 10.8 21s5.7-2.6 5.7-5.7V8.7c1.2.9 2.7 1.4 4.3 1.4V7.1c-2.4 0-4.3-1.9-4.3-4.3V2z" />
                  </svg>
                </a>
              </div>
            </aside>

            <form className="contact-form" onSubmit={submit}>
              {submitted && (
                <div className="form-success">
                  <div className="form-success-icon">✓</div>
                  <h4>Thanks — your inquiry is on its way!</h4>
                  <p>I'll be in touch within 24 hours. Check your email.</p>
                </div>
              )}
              <div className="form-row">
                <div className="field">
                  <label>Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@email.com"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label>Phone (optional)</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="(555) 555-5555"
                  />
                </div>
                <div className="field">
                  <label>Order Type</label>
                  <select value={form.type} onChange={update('type')}>
                    <option>Sugar Cookies</option>
                    <option>Cupcakes</option>
                    <option>Custom Cake</option>
                    <option>Mixed Order</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Event Date</label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={update('date')}
                />
              </div>
              <div className="field">
                <label>Tell me about your event</label>
                <textarea
                  required
                  value={form.details}
                  onChange={update('details')}
                  placeholder="Theme, colors, quantity, flavor preferences..."
                />
              </div>
              <button className="btn btn-gold" type="submit">
                Send Inquiry <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

// ============== Footer ==============
function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">Desserts by Shell</div>
            <div className="footer-brand-sub">Custom · Baked With Love</div>
            <p>
              Hand-decorated sugar cookies, cupcakes, and custom cakes — baked
              fresh from scratch for the moments that matter most.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul className="footer-list">
              <li><a href="/" onClick={navHandler(go, 'home')}>Home</a></li>
              <li><a href={pageToPath('portfolio')} onClick={navHandler(go, 'portfolio')}>Portfolio</a></li>
              <li><a href={pageToPath('contact')} onClick={navHandler(go, 'contact')}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul className="footer-list">
              <li><a href="mailto:hello@dessertsbyshell.com">hello@dessertsbyshell.com</a></li>
              <li>
                <a
                  href="https://www.instagram.com/dessertsbyshell/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/DessertsByShell"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              {/* TODO: replace href with Shell's real TikTok URL */}
              <li><a href="#">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Desserts by Shell · DessertsByShell.com</span>
          <span>Made with <span className="heart">♥</span> in a home kitchen</span>
        </div>
      </div>
    </footer>
  )
}

// ============== App ==============
export default function App({ url }) {
  const [page, go] = usePage(url)

  let body
  if (page === 'portfolio') body = <Portfolio />
  else if (page === 'contact') body = <Contact />
  else body = <Home go={go} />

  return (
    <div className="app">
      <div className="brand-strip" />
      <Nav page={page} go={go} />
      <main>{body}</main>
      <Footer go={go} />
    </div>
  )
}
