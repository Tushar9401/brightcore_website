import React, { useEffect, useState } from 'react';

const navItems = [
  { href: '#products', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' }
];

const trustItems = [
  ['POS', 'Retail billing & inventory'],
  ['Apps', 'iOS & Android solutions'],
  ['Web', 'Ordering & marketing sites']
];

const products = [
  {
    icon: '🧾',
    title: 'Retail POS System',
    text: 'Fast checkout, inventory, customers, reports, barcode support, and business insights in one clean platform.',
    items: ['Billing & product management', 'Inventory tracking', 'Sales reports']
  },
  {
    icon: '📺',
    title: 'In-Store Marketing Display',
    text: 'Turn any TV into a smart promotion screen for offers, product ads, announcements, and customer engagement.',
    items: ['Live promotions', 'TV-ready layouts', 'Remote content control'],
    featured: true
  },
  {
    icon: '🎟️',
    title: 'Smart Lottery System',
    text: 'Make lottery tracking, selling, reporting, and jackpot announcements easier for stores and operators.',
    items: ['Lottery tracking', 'Analytics dashboard', 'Live jackpot display']
  },
  {
    icon: '🛒',
    title: 'Online Ordering Website',
    text: 'Sell products online with a modern website connected to your store operations and customer experience.',
    items: ['Product catalog', 'Online orders', 'Mobile friendly']
  }
];

const services = [
  ['01', 'Website Development', 'Modern marketing websites, ecommerce websites, and business portals.'],
  ['02', 'Mobile App Development', 'Android and iOS applications for customers, staff, and business owners.'],
  ['03', 'Business Automation', 'Automate repetitive tasks, reports, approvals, inventory, and operations.'],
  ['04', 'Dashboard & Analytics', 'Track performance, sales, customers, and operations with clear reports.']
];

const caseStudies = [
  {
    title: 'Star Bazar Digital Store Platform',
    text: 'POS, website, and mobile app built to help a retail business manage sales and grow online.',
    meta: 'POS • Website • Mobile App',
    gradient: 'gradient-one'
  },
  {
    title: 'Smart Lottery Management System',
    text: 'A store-focused lottery system designed for tracking, reporting, selling, and live jackpot display.',
    meta: 'Lottery • Reports • Digital Display',
    gradient: 'gradient-two'
  }
];

const steps = [
  ['1', 'Understand', 'We learn your business, problems, users, and goals.'],
  ['2', 'Design', 'We create screens, workflows, and a practical development plan.'],
  ['3', 'Build', 'We develop, test, and improve the product with your feedback.'],
  ['4', 'Launch', 'We help you go live and support future improvements.']
];

function Brand({ footer = false }) {
  return (
    <a href="#" className={`brand${footer ? ' footer-brand' : ''}`}>
      <span className="brand-mark">B</span>
      <span>
        BrightCore <strong>Solutions</strong>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav container">
        <Brand />
        <button
          className="menu-btn"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Get a Demo
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="eyebrow">Software products + custom development</div>
          <h1>Build smarter business systems that sell, manage, and grow.</h1>
          <p>
            BrightCore Solutions creates powerful digital products for retail stores,
            restaurants, gas stations, grocery businesses, service companies, and growing
            brands worldwide.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Request a Free Demo</a>
            <a href="#products" className="btn btn-secondary">Explore Products</a>
          </div>
          <div className="trust-row">
            {trustItems.map(([title, text]) => (
              <div key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-card reveal">
          <div className="dashboard-card main-dashboard">
            <div className="dash-header">
              <span></span><span></span><span></span>
            </div>
            <div className="dash-title">Business Command Center</div>
            <div className="stats-grid">
              <div><small>Sales Today</small><strong>$8,420</strong><em>+18%</em></div>
              <div><small>Orders</small><strong>342</strong><em>Live</em></div>
              <div><small>Inventory</small><strong>96%</strong><em>Tracked</em></div>
              <div><small>Displays</small><strong>12</strong><em>Online</em></div>
            </div>
            <div className="chart-bars">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div className="floating-card card-one">Digital Signage Live</div>
          <div className="floating-card card-two">Mobile App Ready</div>
        </div>
      </div>
    </section>
  );
}

function Logos() {
  return (
    <section className="logos container">
      <span>Trusted use cases for</span>
      <strong>Retail</strong>
      <strong>Grocery</strong>
      <strong>Gas Stations</strong>
      <strong>Restaurants</strong>
      <strong>Service Businesses</strong>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="section products">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Our Products</span>
          <h2>Ready-to-launch software for modern businesses.</h2>
          <p>Start with our proven products, then customize them based on your business workflow.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card reveal${product.featured ? ' featured' : ''}`} key={product.title}>
              <div className="icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.text}</p>
              <ul>
                {product.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container service-grid">
        <div className="service-copy reveal">
          <span className="eyebrow">Custom Software Development</span>
          <h2>Have a business idea? We can build it.</h2>
          <p>
            From websites and mobile apps to dashboards, automation tools, booking systems,
            CRM platforms, and custom workflows, BrightCore builds software around the way
            your business actually works.
          </p>
          <a href="#contact" className="btn btn-primary">Discuss Your Project</a>
        </div>
        <div className="service-list reveal">
          {services.map(([number, title, text]) => (
            <div key={number}>
              <span>{number}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section id="work" className="section case-studies">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Proven Work</span>
          <h2>Real products built for real businesses.</h2>
        </div>
        <div className="case-grid">
          {caseStudies.map((study) => (
            <div className="case-card reveal" key={study.title}>
              <div className={`case-image ${study.gradient}`}></div>
              <div className="case-body">
                <h3>{study.title}</h3>
                <p>{study.text}</p>
                <span>{study.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">How We Work</span>
          <h2>Simple process. Fast execution. Clear results.</h2>
        </div>
        <div className="steps">
          {steps.map(([number, title, text]) => (
            <div className="step reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [note, setNote] = useState('');

  const sendMessage = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const business = formData.get('business').trim();
    const message = formData.get('message').trim();

    const subject = encodeURIComponent(`BrightCore Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness / Project: ${business}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:admin@brightcoresolutions.com?subject=${subject}&body=${body}`;
    setNote('Opening your email app...');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-card reveal">
        <div>
          <span className="eyebrow">Let's Build Something Useful</span>
          <h2>Ready to grow your business with software?</h2>
          <p>Book a free demo or share your idea. We'll help you choose the right technology path.</p>
        </div>
        <form className="contact-form" onSubmit={sendMessage}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Email Address" required />
          <input type="text" name="business" placeholder="Business Type / Project Idea" />
          <textarea name="message" placeholder="Tell us what you need"></textarea>
          <button className="btn btn-primary" type="submit">Send Inquiry</button>
          <p id="form-note">{note}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand footer />
          <p>Software products and custom development for businesses worldwide.</p>
        </div>
        <div>
          <h4>Products</h4>
          <a href="#products">POS System</a>
          <a href="#products">In-Store Marketing</a>
          <a href="#products">Lottery System</a>
        </div>
        <div>
          <h4>Services</h4>
          <a href="#services">Web Development</a>
          <a href="#services">Mobile Apps</a>
          <a href="#services">Custom Software</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="mailto:admin@brightcoresolutions.com">admin@brightcoresolutions.com</a>
          <a href="#contact">Request Demo</a>
        </div>
      </div>
      <div className="container footer-bottom">© 2026 BrightCore Solutions. All rights reserved.</div>
    </footer>
  );
}

function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Logos />
        <Products />
        <Services />
        <CaseStudies />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
