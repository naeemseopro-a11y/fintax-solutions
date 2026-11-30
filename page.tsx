import {
  ArrowRight, ArrowUpRight, CheckCircle2, FileText, Calculator,
  BriefcaseBusiness, Wallet, Building2, ReceiptText, TrendingUp,
  ShieldCheck, Clock3, Menu, Phone, Mail, MapPin, ChevronDown
} from "lucide-react";

const services = [
  { icon: FileText, number: "01", title: "Tax Filing & Preparation", text: "Clear, organised tax return support designed to make filing simpler and more manageable." },
  { icon: Calculator, number: "02", title: "Bookkeeping & Accounting", text: "Reliable financial records, reconciliations and reporting to help you understand your numbers." },
  { icon: Building2, number: "03", title: "Business Registration", text: "Guidance through business setup and registration requirements, from planning to paperwork." },
  { icon: Wallet, number: "04", title: "Payroll Management", text: "Structured payroll support to help keep employee payments and records organised." },
  { icon: BriefcaseBusiness, number: "05", title: "Financial Consulting", text: "Practical financial insight to support stronger decisions and sustainable business growth." },
  { icon: ReceiptText, number: "06", title: "Corporate Tax Services", text: "Corporate tax support focused on compliance, accurate records and informed planning." },
  { icon: FileText, number: "07", title: "Sales Tax & VAT", text: "Assistance with sales tax and VAT processes, documentation and filing requirements." },
  { icon: TrendingUp, number: "08", title: "Tax Planning & Advisory", text: "Forward-looking tax guidance to help you plan responsibly and avoid last-minute surprises." },
];

const reasons = [
  ["Practical guidance", "Straightforward explanations and clear next steps, without unnecessary complexity."],
  ["A detail-focused approach", "Careful attention to documentation, deadlines and the details that matter."],
  ["Support that scales", "Services shaped around individuals, startups and established businesses."],
];

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Professional tax & business support in Pakistan</span>
          <div className="topbar-contact"><span><Phone size={13}/> Contact our team</span><span><Mail size={13}/> hello@fintaxsolutions.pk</span></div>
        </div>
      </div>

      <header className="header">
        <div className="container nav">
          <a className="brand" href="#" aria-label="FinTax Solutions home">
            <span className="brand-mark">F<span>.</span></span>
            <span className="brand-name">FinTax <b>Solutions</b><small>TAX • ACCOUNTING • ADVISORY</small></span>
          </a>
          <nav className="desktop-nav">
            <a className="active" href="#home">Home</a><a href="#about">About Us</a>
            <a href="#services">Services <ChevronDown size={13}/></a><a href="#why-us">Why Choose Us</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="#contact">Get a Consultation <ArrowUpRight size={16}/></a>
          <a className="mobile-menu" href="#services" aria-label="Jump to services"><Menu/></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow light"><span></span> YOUR PARTNER IN FINANCIAL CLARITY</div>
            <h1>Make confident<br/>moves with <em>clarity.</em></h1>
            <p className="hero-lead">Thoughtful tax, accounting and business support that helps you stay organised, meet your obligations and focus on what comes next.</p>
            <div className="hero-actions"><a className="btn btn-gold" href="#contact">Speak with an advisor <ArrowRight size={17}/></a><a className="text-link light-link" href="#services">Explore our services <ArrowUpRight size={16}/></a></div>
            <div className="hero-trust"><span><CheckCircle2 size={16}/> Clear, practical guidance</span><span><CheckCircle2 size={16}/> Business-minded support</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract financial dashboard illustration">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="visual-card">
              <div className="visual-card-top"><span>FINANCIAL OVERVIEW</span><span className="live-dot">●</span></div>
              <div className="visual-title">A clearer view<br/>of your business.</div>
              <div className="chart-labels"><span>Planning</span><span>Compliance</span><span>Growth</span></div>
              <div className="chart"><i style={{height:"35%"}}/><i style={{height:"49%"}}/><i style={{height:"43%"}}/><i style={{height:"67%"}}/><i style={{height:"59%"}}/><i style={{height:"82%"}}/><i style={{height:"74%"}}/><i style={{height:"95%"}}/></div>
              <div className="visual-foot"><span>Clarity in every number</span><ArrowUpRight size={17}/></div>
            </div>
            <div className="floating-note"><span className="note-icon"><ShieldCheck size={20}/></span><span><b>Stay informed</b><small>Plan with confidence</small></span></div>
            <div className="hero-seal">FINANCIAL<br/>CLARITY<br/><b>✦</b></div>
          </div>
          <div className="hero-bottom"><span>01 / 03</span><span className="hero-line"></span><span>FINANCIAL PARTNERSHIP, REIMAGINED</span></div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-inner"><p>Good financial decisions begin with <b>the right understanding.</b></p><span>Taxation <i>•</i> Accounting <i>•</i> Advisory</span></div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-art">
            <div className="about-art-main"><div className="art-kicker">BUILT AROUND YOUR BUSINESS</div><div className="art-big">Clarity<br/><i>creates</i><br/>confidence.</div><div className="art-bottom"><span>FIN / TAX</span><span>EST. FOR YOUR NEXT CHAPTER</span></div></div>
            <div className="about-stamp">YOUR<br/>FINANCIAL<br/><b>ALLY</b></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span></span> ABOUT FINTAX SOLUTIONS</div>
            <h2>More than numbers.<br/><em>A clearer way forward.</em></h2>
            <p className="section-lead">Managing tax and finances should feel less complicated. FinTax Solutions is being built around a simple idea: give people and businesses clear, dependable support for the financial work that keeps them moving.</p>
            <p>From tax preparation and bookkeeping to business advisory, our approach puts clarity, care and practical guidance first. We help you understand the process, organise the details and take your next step with greater confidence.</p>
            <a className="text-link" href="#contact">Get to know us <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow"><span></span> WHAT WE DO</div><h2>Support for every<br/><em>stage of business.</em></h2></div><div className="heading-aside"><p>From everyday financial tasks to important business decisions, find the support that fits your needs.</p><a className="text-link" href="#contact">Discuss your requirements <ArrowUpRight size={16}/></a></div></div>
          <div className="services-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={23} strokeWidth={1.5}/></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={18}/></a></article>; })}</div>
        </div>
      </section>

      <section className="why-section" id="why-us">
        <div className="container why-grid">
          <div><div className="eyebrow light"><span></span> THE FINTAX APPROACH</div><h2>Good advice.<br/><em>Clear direction.</em></h2><p className="why-lead">Financial support should give you confidence, not more questions. We aim to make every interaction clear, considered and useful.</p><a className="btn btn-gold" href="#contact">Let's talk <ArrowRight size={17}/></a></div>
          <div className="reason-list">{reasons.map(([title, text], i) => <div className="reason" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={19}/></div>)}</div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container"><div className="section-heading"><div><div className="eyebrow"><span></span> HOW IT WORKS</div><h2>A simple process.<br/><em>A stronger start.</em></h2></div><p className="heading-aside process-aside">A clear path from your first question to a practical plan of action.</p></div>
          <div className="process-grid"><div><span>01</span><h3>Tell us what you need</h3><p>Share your situation, goals and the support you're looking for.</p></div><div><span>02</span><h3>Understand your options</h3><p>We discuss the details and outline a practical way forward.</p></div><div><span>03</span><h3>Move forward with clarity</h3><p>Take the next steps with a clearer understanding of the work ahead.</p></div></div>
        </div>
      </section>

      <section className="cta-section" id="contact"><div className="container cta-inner"><div><div className="eyebrow light"><span></span> START A CONVERSATION</div><h2>Let's make your next<br/><em>step a confident one.</em></h2><p>Tell us what you're working on. We'll help you understand where to begin.</p></div><a className="btn btn-gold" href="mailto:hello@fintaxsolutions.pk?subject=FinTax%20Solutions%20Consultation">Request a consultation <ArrowUpRight size={18}/></a></div></section>

      <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#"><span className="brand-mark">F<span>.</span></span><span className="brand-name">FinTax <b>Solutions</b><small>TAX • ACCOUNTING • ADVISORY</small></span></a><p>Clear, practical tax and financial support for individuals and businesses.</p></div><div><h4>Explore</h4><a href="#about">About us</a><a href="#services">Our services</a><a href="#why-us">Why choose us</a><a href="#contact">Contact</a></div><div><h4>Our services</h4><a href="#services">Tax preparation</a><a href="#services">Bookkeeping</a><a href="#services">Business registration</a><a href="#services">Tax advisory</a></div><div><h4>Get in touch</h4><p><Mail size={15}/> hello@fintaxsolutions.pk</p><p><Phone size={15}/> Add your business number</p><p><MapPin size={15}/> Pakistan</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} FinTax Solutions. All rights reserved.</span><span>Built for clarity. Designed for confidence.</span></div></div></footer>
    </main>
  );
}
