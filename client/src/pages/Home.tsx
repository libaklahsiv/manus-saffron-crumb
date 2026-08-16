/**
 * Saffron & Crumb visual direction: Temple Courtyard Patisserie.
 * Use warm editorial food imagery, saffron-orange accents, tactile paper surfaces,
 * and asymmetric courtyard-like compositions. See /ideas.md for the full system.
 */
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

type Product = {
  name: string;
  subtitle: string;
  price: string;
  image: string;
  tone: "cream" | "saffron" | "leaf" | "brown";
  isNew?: boolean;
};

const products: Product[] = [
  {
    name: "Elaichi milk bun",
    subtitle: "Cardamom cloud · coconut sugar",
    price: "₹120",
    image: "/manus-storage/saffron-crumb-cardamom-bun_7f00922b.jpg",
    tone: "cream",
    isNew: true,
  },
  {
    name: "Rose pistachio loaf",
    subtitle: "Rose glaze · roasted pista",
    price: "₹180",
    image: "/manus-storage/saffron-crumb-rose-loaf_262ffbdb.jpg",
    tone: "saffron",
  },
  {
    name: "Masala croissant",
    subtitle: "Curry leaf · black sesame",
    price: "₹150",
    image: "/manus-storage/saffron-crumb-masala-croissant_bd47eaf3.jpg",
    tone: "leaf",
    isNew: true,
  },
  {
    name: "Dusk-salt brownie",
    subtitle: "Cocoa nib · sea salt",
    price: "₹110",
    image: "",
    tone: "brown",
  },
];

const navItems = [
  ["Today’s bake", "bake"],
  ["Our story", "story"],
  ["Visit", "visit"],
] as const;

export default function Home() {
  const [basketCount, setBasketCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 18);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const addToBasket = (productName: string) => {
    setBasketCount((count) => count + 1);
    toast.success(`${productName} added to your basket`, {
      description: "Your warm batch is waiting at the counter.",
    });
  };

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span>Fresh batch from the oven at 4:00 PM</span>
        <span className="announcement-dot" aria-hidden="true" />
        <span>Order before 3:30 PM for same-day pickup</span>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <button className="brand" onClick={() => goTo("top")} aria-label="Return to Saffron & Crumb home">
          <img src="/manus-storage/saffron-crumb-mark_84b6c036.png" alt="" className="brand-mark" />
          <span className="brand-name">Saffron <i>&</i> Crumb</span>
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => goTo(id)}>{label}</button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="basket-button" onClick={() => {
            if (basketCount === 0) toast("Your basket is still craving something warm.");
            else toast(`${basketCount} item${basketCount === 1 ? "" : "s"} are in your basket.`);
          }} aria-label={`View basket with ${basketCount} items`}>
            <ShoppingBag size={18} strokeWidth={1.9} />
            <span>Basket</span>
            <b>{basketCount.toString().padStart(2, "0")}</b>
          </button>
          <button className="mobile-menu-button" onClick={() => setMobileOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => goTo(id)}>{label}<ArrowUpRight size={16} /></button>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> New bakery · Bengaluru</p>
            <h1 id="hero-title">Baked with<br /><em>the spice drawer</em><br />open.</h1>
            <p className="hero-description">Small-batch cakes, buns and buttery things with a South Indian point of view. Good butter. Better cardamom.</p>
            <div className="hero-actions">
              <button className="primary-action" onClick={() => goTo("bake")}>
                Choose today’s warm batch <ArrowDownRight size={19} />
              </button>
              <button className="text-action" onClick={() => goTo("story")}>How we bake <ArrowUpRight size={17} /></button>
            </div>
            <div className="hero-meta">
              <div className="hero-seal"><img src="/manus-storage/saffron-crumb-mark_84b6c036.png" alt="" /></div>
              <p><strong>Flour, fruit &amp; feeling.</strong><br />Made in our small city kitchen.</p>
            </div>
          </div>

          <div className="hero-visual" aria-label="A selection of freshly baked South Indian inspired pastries">
            <div className="hero-image-wrap">
              <img src="/manus-storage/saffron-crumb-hero_2a6b645b.jpg" alt="Freshly baked croissants, buns and loaf slices on handcrafted plates" />
            </div>
            <div className="hero-card note-card">
              <span>Today’s tiny joy</span>
              <strong>Honeyed<br />milk bun</strong>
              <i>with elaichi &amp; a little sun</i>
            </div>
            <div className="hero-card open-card">
              <Sparkles size={16} />
              <span>Open today</span>
              <strong>08:00—20:30</strong>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section className="flavour-ribbon" aria-label="Bakery ingredients and methods">
          <div className="flavour-track">
            <span>Wild cardamom</span><i>✦</i><span>Good butter</span><i>✦</i><span>Stoneground flour</span><i>✦</i><span>Fresh from the oven</span><i>✦</i>
            <span>Wild cardamom</span><i>✦</i><span>Good butter</span><i>✦</i><span>Stoneground flour</span><i>✦</i><span>Fresh from the oven</span><i>✦</i>
          </div>
        </section>

        <section className="bake-section" id="bake" aria-labelledby="bake-title">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span /> The counter, today</p>
              <h2 id="bake-title">The things we’d<br /><em>save you the last one of.</em></h2>
            </div>
            <button className="outline-action" onClick={() => toast("The full counter menu is arriving soon — today’s favourites are below.")}>See full counter <ArrowUpRight size={17} /></button>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <article className={`product-card product-${product.tone}`} key={product.name}>
                <div className="product-image-frame">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="brownie-illustration" aria-label="Dusk-salt brownie illustration">
                      <div className="brownie-square one" /><div className="brownie-square two" /><div className="brownie-square three" />
                      <span>4 PM<br />fresh tray</span>
                    </div>
                  )}
                  {product.isNew && <span className="fresh-pill">Fresh from oven</span>}
                  <span className="product-index">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.subtitle}</p>
                  </div>
                  <div className="order-ticket">
                    <strong>{product.price}</strong>
                    <button onClick={() => addToBasket(product.name)} aria-label={`Add ${product.name} to basket`}><Plus size={18} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="story" aria-labelledby="story-title">
          <div className="story-stamp">
            <img src="/manus-storage/saffron-crumb-mark_84b6c036.png" alt="" />
            <span>Made for a<br />slow bite</span>
          </div>
          <div className="story-card">
            <p className="eyebrow light"><span /> What is Saffron &amp; Crumb?</p>
            <h2 id="story-title">A bakery with<br />a <em>Southern</em><br />accent.</h2>
            <p>We start with what already makes a kitchen feel like home: curry leaf, coconut, nannari, fruit in season. Then we fold it into the kind of flaky, tender, seriously good things you want to take home.</p>
            <button className="story-link" onClick={() => toast("Meet the baker: a tiny kitchen with a very large spice shelf.")}>Meet our little kitchen <ArrowUpRight size={17} /></button>
          </div>
          <div className="story-quote"><span>“</span>Every batch has<br />a little weather in it.</div>
        </section>

        <section className="ritual-section" id="visit" aria-labelledby="ritual-title">
          <div className="ritual-copy">
            <p className="eyebrow"><span /> Catch us warm</p>
            <h2 id="ritual-title">Stop by for a<br /><em>slow morning.</em></h2>
            <p>Pull up a chair, pick a pastry, and have something poured. The oven is often louder than the playlist.</p>
            <div className="visit-details">
              <div><small>Counter hours</small><strong>Daily · 08:00—20:30</strong></div>
              <div><small>Find the scent</small><strong>Indiranagar, Bengaluru</strong></div>
            </div>
            <button className="primary-action dark-button" onClick={() => toast("Directions will be available when our doors open. Until then, follow the butter scent.")}>Find our counter <ArrowUpRight size={19} /></button>
          </div>
          <div className="ritual-panel">
            <p>ONE MORE WARM THING?</p>
            <h3>Pre-order a<br />whole loaf.</h3>
            <p className="ritual-small">For birthdays, Sundays, or keeping entirely to yourself.</p>
            <button onClick={() => addToBasket("a whole loaf")}>Reserve a loaf <ChevronRight size={18} /></button>
            <div className="ritual-orbit"><img src="/manus-storage/saffron-crumb-mark_84b6c036.png" alt="" /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand"><img src="/manus-storage/saffron-crumb-mark_84b6c036.png" alt="" /><span>Saffron <i>&</i> Crumb</span></div>
          <p>Made slowly, with the spice drawer open.</p>
          <button onClick={() => goTo("top")}>Back to top <ArrowUpRight size={16} /></button>
        </div>
        <div className="footer-bottom"><span>© 2026 Saffron &amp; Crumb</span><span>Good baking needs both time &amp; heat.</span><span>Built for warm things.</span></div>
      </footer>
    </div>
  );
}
