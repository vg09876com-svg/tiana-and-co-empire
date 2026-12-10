
import { useState } from "react";
import "./App.css";

const whatsappLink =
  "https://wa.me/2349124952440?text=Hello%20Tiana%20%26%20Co%20Empire%2C%20I%20would%20like%20to%20make%20an%20order.";

const products = [
  {
    number: "01",
    name: "Elegant Outfits",
    description: "Discover your next statement look.",
    image: "/images/photo_2026-12-10_10-08-41.jpg",
  },
  {
    number: "02",
    name: "Chic Footwear",
    description: "Step out with effortless confidence.",
    image: "/images/photo_2026-12-10_10-08-46.jpg",
  },
  {
    number: "03",
    name: "Statement Styles",
    description: "Beautiful pieces for unforgettable moments.",
    image: "/images/photo_2026-12-10_10-08-50.jpg",
  },
];

const experiences = [
  {
    number: "01",
    title: "Timeless Elegance",
    description:
      "Explore beautiful styles that bring sophistication and elegance to your wardrobe.",
    icon: "✧",
  },
  {
    number: "02",
    title: "Express Your Style",
    description:
      "Find fashion pieces that celebrate your individuality and let your personality shine.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Feel Confident",
    description:
      "Step into every moment with confidence and make every outfit your own.",
    icon: "♡",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-navigation"
          className={menuOpen ? "nav-open" : ""}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#collection" onClick={closeMenu}>Collections</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-slideshow">
          <img
            src="/images/photo_2026-12-10_10-08-41.jpg"
            alt=""
            className="hero-slide slide-one"
          />

          <img
            src="/images/photo_2026-12-10_10-08-46.jpg"
            alt=""
            className="hero-slide slide-two"
          />

          <img
            src="/images/photo_2026-12-10_10-08-50.jpg"
            alt=""
            className="hero-slide slide-three"
          />
        </div>

        <div className="hero-content">
          <p className="eyebrow">STYLE • BEAUTY • CONFIDENCE</p>

          <h1>
            Elegance is
            <br />
            your signature.
          </h1>

          <p className="hero-description">
            Discover beautiful fashion pieces and timeless styles
            carefully selected to make every moment unforgettable.
          </p>

          <a href="#collection" className="hero-button">
            EXPLORE COLLECTION <span>→</span>
          </a>

          <p className="hero-note">YOUR STYLE. YOUR STATEMENT.</p>
        </div>

        <div className="hero-decoration">
          <span>TC</span>
          <div />
          <p>THE ART OF ELEGANCE</p>
        </div>

        <div className="hero-bottom">
          <span>TIMELESS FASHION</span>
          <span>MADE FOR THE MODERN WOMAN</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro" id="about">
        <p className="eyebrow">WELCOME TO TIANA & CO EMPIRE</p>

        <h2>Where fashion meets confidence.</h2>

        <p>
          From elegant outfits to beautiful footwear, discover pieces
          that help you express your unique style.
        </p>
      </section>

      {/* BRAND STORY */}
      <section className="brand-story">
        <div className="brand-story-image">
          <img
            src="/images/photo_2026-12-10_10-08-50.jpg"
            alt="Fashion style from Tiana and Co Empire"
          />

          <div className="brand-image-label">
            <span>TC</span>
            <p>THE ART OF ELEGANCE</p>
          </div>
        </div>

        <div className="brand-story-content">
          <p className="eyebrow">MORE THAN JUST FASHION</p>

          <h2>
            Confidence begins
            <br />
            with what you wear.
          </h2>

          <div className="gold-line"></div>

          <p className="brand-story-description">
            At Tiana & Co Empire, we believe that personal style is
            a beautiful expression of who you are. Every look tells
            a story, and every detail deserves to make an impression.
          </p>

          <p className="brand-story-description">
            Discover styles that celebrate elegance, individuality
            and the confidence to stand out.
          </p>

          <a href="#collection" className="story-link">
            DISCOVER OUR COLLECTION <span>→</span>
          </a>

          <div className="brand-signature">
            Elegance is your signature.
          </div>
        </div>
      </section>

      {/* ACTUAL PRODUCTS - NOW BEFORE EXPERIENCE */}
      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR SELECTION</p>
            <h2>Explore the collection</h2>
          </div>

          <p>Beautiful styles. Unforgettable impressions.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.number}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>{product.number}</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="product-order"
                >
                  ENQUIRE ON WHATSAPP ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* THE TIANA EXPERIENCE - AFTER PRODUCTS */}
      <section className="experience">
        <div className="experience-heading">
          <p className="eyebrow">THE TIANA EXPERIENCE</p>

          <h2>
            Fashion is more than
            <br />
            what you wear.
          </h2>

          <p>
            It's how you express yourself, embrace your individuality
            and show up with confidence.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((item) => (
            <article className="experience-card" key={item.number}>
              <span className="experience-number">{item.number}</span>

              <div className="experience-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="experience-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
        <p className="eyebrow">LET'S GET YOU STYLED</p>

        <h2>Your next favourite look is waiting.</h2>

        <p>Contact us directly on WhatsApp to make an order.</p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="contact-button"
        >
          CHAT WITH US ON WHATSAPP ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <p>TIANA & CO EMPIRE</p>

        <span>Elegance is your signature.</span>

        <small>© 2026 Tiana & Co Empire. All rights reserved.</small>
      </footer>
    </main>
  );
}

export default App;
