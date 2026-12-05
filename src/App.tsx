import ResumeServices from "./ResumeServices";
import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2,
  Code2, GraduationCap, Menu, Search, ShieldCheck, Sparkles, X
} from "lucide-react";
import { categories, resources } from "./resources";

function App() {
  const [activeCategory, setActiveCategory] = useState("All Resources");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleResources = useMemo(() => resources.filter((resource) => {
    const categoryMatch = activeCategory === "All Resources" || resource.category === activeCategory;
    const searchMatch = `${resource.title} ${resource.category} ${resource.description}`
      .toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const featured = resources.filter((resource) => resource.featured);

  const goToResources = () => document.getElementById("resources")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="LearningHub home">
          <span className="brand-mark"><BookOpen size={19} /></span>
          <span>Learning<span className="brand-light">Hub</span></span>
        </a>
        <nav className={`nav-links ${mobileOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#resume-services" onClick={() => setMobileOpen(false)}>
  Resume Templates
</a>
          <a href="#resources" onClick={() => setMobileOpen(false)}>Resources</a>
          <a href="#benefits" onClick={() => setMobileOpen(false)}>Why LearnHub</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
        </nav>
        <button className="nav-cta" onClick={goToResources}>Explore notes <ArrowUpRight size={16} /></button>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR LEARNING STARTS HERE</div>
            <h1>Learn better.<br /><span>Grow faster.</span></h1>
            <p className="hero-description">
              Explore quality learning resources, technical notes, interview preparation materials and career-focused playbooks — all in one place.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={goToResources}>Explore resources <ArrowRight size={17} /></button>
              <a className="button button-secondary" href="#resources">Browse notes <ArrowDown size={16} /></a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><CheckCircle2 size={17} /></div>
              <span>Simple resources. Focused learning. Better preparation.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Learning resources illustration">
            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />
            <div className="visual-glow" />
            <div className="main-visual-card">
              <div className="visual-card-top"><span className="window-dots"><i /><i /><i /></span><span>LEARNING SPACE</span><Sparkles size={15} /></div>
              <div className="visual-book"><BookOpen size={46} strokeWidth={1.4} /></div>
              <div className="visual-card-title">Your next skill<br />starts here.</div>
              <div className="visual-lines"><i /><i /><i /></div>
              <div className="visual-tags"><span>LEARN</span><span>PRACTICE</span><span>GROW</span></div>
            </div>
            <div className="float-card float-top"><Code2 size={17} /><span>Technical notes</span></div>
            <div className="float-card float-bottom"><GraduationCap size={18} /><span>Career preparation</span></div>
            <div className="visual-star star-one">✳</div>
            <div className="visual-star star-two">✦</div>
          </div>
          <a className="scroll-hint" href="#resources"></a>
        </section>
        {/* INFINITE SCROLLING RESOURCE MARQUEE */}
<section className="resource-marquee">

    <div className="resource-marquee-track">

        {[...resources, ...resources].map((item, index) => (
            <button
                key={`${item.id}-${index}`}
                className="marquee-item"
                onClick={() => {
                    setActiveCategory(item.category);
                    goToResources();
                }}
            >
                <span className="marquee-icon">
                    {item.icon}
                </span>

                {item.title}

                <span className="marquee-dot">✦</span>
            </button>
        ))}

    </div>

</section>

        <section className="featured-section section-wrap">
          <div className="section-heading">
            <div><div className="eyebrow">START WITH THE ESSENTIALS</div><h2>Popular resources</h2></div>
            <button className="text-link" onClick={goToResources}>View all resources <ArrowRight size={16} /></button>
          </div>
          <div className="featured-grid">
            {featured.map((item, index) => (
              <article className={`featured-card featured-${index + 1}`} key={item.id}>
                <div className="featured-card-top"><span className="resource-icon">{item.icon}</span><span className="featured-label">POPULAR</span></div>
                <div><div className="card-category">{item.category}</div><h3>{item.title}</h3><p>{item.description}</p></div>
                <a className="card-arrow" href="#resources" aria-label={`Explore ${item.title}`}><ArrowUpRight size={19} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="resources-section section-wrap" id="resources">

    <div className="section-heading resource-heading">
        <div>
            <div className="eyebrow">BUILD YOUR KNOWLEDGE</div>
            <h2>Explore all resources</h2>
            <p className="section-subtitle">
                Find the right material for your next learning goal.
            </p>
        </div>
    </div>

    <div className="resource-controls">

        {/* INFINITE SCROLLING RESOURCE NAMES */}
        <div className="resource-controls">

    {/* STATIC CATEGORY FILTERS */}
    <div className="category-list">
        {categories.map((category) => (
            <button
                key={category}
                className={`category-chip ${
                    activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
            >
                {category}
            </button>
        ))}
    </div>

    {/* PREMIUM SEARCH BAR */}
    <label className="search-box">
        <Search size={19} />

        <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your resources..."
        />

        {search && (
            <button
                type="button"
                className="search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
            >
                <X size={16} />
            </button>
        )}
    </label>

</div>

        {/* SEARCH BAR */}
        <label className="search-box">
            <Search size={17} />

            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search resources..."
            />
        </label>

    </div>

    {/* RESOURCE CARDS */}
    <div className="resource-grid">

        {visibleResources.map((item) => (
            <article className="resource-card" key={item.id}>

                <div className="resource-card-art">
                    <span className="resource-art-icon">
                        {item.icon}
                    </span>

                    <span className="resource-art-label">
                        {item.detail}
                    </span>

                    <div className="art-orb" />
                </div>

                <div className="resource-card-content">

                    <div className="card-category">
                        {item.category}
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    {item.url ? (
                        <a
                            className="resource-button"
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Get this resource
                            <ArrowUpRight size={16} />
                        </a>
                    ) : (
                        <span className="resource-unavailable">
                            Link will be added soon
                        </span>
                    )}

                </div>

            </article>
        ))}

    </div>

    {visibleResources.length === 0 && (
        <div className="empty-state">
            No resources found. Try another search or category.
        </div>
    )}

</section>
<ResumeServices />
        <section className="benefits-section section-wrap" id="benefits">
          <div className="benefits-intro"><div className="eyebrow">A CLEARER WAY TO LEARN</div><h2>Everything you need<br />to move forward.</h2><p>Spend less time searching and more time learning with organized resources made for focused preparation.</p></div>
          <div className="benefit-list">
            <div className="benefit-item"><span><BookOpen size={21} /></span><div><h3>Easy to explore</h3><p>Resources are organized into clear categories so you can find what you need.</p></div></div>
            <div className="benefit-item"><span><GraduationCap size={22} /></span><div><h3>Beginner-friendly</h3><p>Build your understanding with structured notes and learning materials.</p></div></div>
            <div className="benefit-item"><span><ShieldCheck size={21} /></span><div><h3>Direct access</h3><p>Open the resource page directly through its provided SuperProfile link.</p></div></div>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-heading"><div className="eyebrow">GOOD TO KNOW</div><h2>Frequently asked questions</h2></div>
          <div className="faq-list">
            <details><summary>How do I access a resource?<span>+</span></summary><p>Choose a resource and select its access button. You will be redirected to the relevant SuperProfile page.</p></details>
            <details><summary>Do I need to create an account here?<span>+</span></summary><p>No. You can browse this website without signing in or creating an account.</p></details>
            <details><summary>Where do payments happen?<span>+</span></summary><p>This website does not collect payments. If a resource is paid, any purchase is handled on its linked SuperProfile page.</p></details>
            <details><summary>Can I browse on my phone?<span>+</span></summary><p>Yes. The website is responsive and designed for mobile, tablet and desktop screens.</p></details>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main section-wrap">
          <a className="brand" href="#home"><span className="brand-mark"><BookOpen size={19} /></span><span>Learning<span className="brand-light">Hub</span></span></a>
          <p>Learn something useful today.</p>
          <div className="footer-links"><a href="#home">Home</a><a href="#resources">All resources</a><a href="#benefits">About</a><a href="#faq">FAQ</a></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} LearningHub. All rights reserved.</span><span>Made for curious minds.</span></div>
      </footer>
    </div>
  );
}

export default App;