import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const menuItems = [
    { image: "/images/hot-beverages.png", name: "Hot Beverages", text: "A wide range of steaming hot coffee to make you fresh and light." },
    { image: "/images/cold-beverages.png", name: "Cold Beverages", text: "Creamy and frothy cold coffee to keep you cool." },
    { image: "/images/refreshment.png", name: "Refreshment", text: "Fruit and icy refreshing drinks to make you feel refreshed." },
    { image: "/images/special-combo.png", name: "Special Combos", text: "Your favourite food and drink combinations." },
    { image: "/images/desserts.png", name: "Desserts", text: "Satiate your palate and take your taste buds on a culinary treat." },
    { image: "/images/burger-frenchfries.png", name: "Burger & French Fries", text: "Quick bites to satisfy your hunger any time of day." },
  ];

  const testimonials = [
    { image: "/images/user-1.jpg", name: "Sarah", feedback: "Loved the French roast. Perfectly balanced and rich. Will order again!" },
    { image: "/images/user-2.jpg", name: "James", feedback: "Great espresso blend! Smooth and bold flavour. Fast shipping too!" },
    { image: "/images/user-3.jpg", name: "Brown", feedback: "Fantastic mocha flavour. Fresh and aromatic. Quick shipping!" },
    { image: "/images/user-4.jpg", name: "Emily", feedback: "Excellent quality! Fresh beans and quick delivery. Highly recommend." },
    { image: "/images/user-5.jpg", name: "Johnson", feedback: "Best decaf I've tried! Smooth and flavourful. Arrived promptly." },
  ];

  const galleryImages = [
    "/images/gallery-1.jpg", "/images/gallery-2.jpg", "/images/gallery-3.jpg",
    "/images/gallery-4.jpg", "/images/gallery-5.jpg", "/images/gallery-6.jpg",
  ];

  const closeMenu = () => setMenuOpen(false);
  const openModal = (modal) => { setActiveModal(modal); closeMenu(); };
  const closeModal = () => setActiveModal(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been submitted.`);
    setFormData({ name: "", email: "", message: "" });
    closeModal();
  };

  return (
    <div className="app">
      <header>
        <nav className="navbar section-content">
          <a href="#home" className="nav-logo" onClick={closeMenu}>
            <h2 className="logo-text">☕️ Coffee</h2>
          </a>

          <button className="menu-open-label" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <i className="fas fa-bars"></i>
          </button>

          <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <button className="menu-close-label" onClick={closeMenu} aria-label="Close menu">
              <i className="fas fa-times"></i>
            </button>

            <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
            <li><button className="nav-link nav-button" onClick={() => openModal("about")}>About</button></li>
            <li><a href="#menu" className="nav-link" onClick={closeMenu}>Menu</a></li>
            <li><a href="#testimonials" className="nav-link" onClick={closeMenu}>Testimonials</a></li>
            <li><a href="#gallery" className="nav-link" onClick={closeMenu}>Gallery</a></li>
            <li><button className="nav-link nav-button" onClick={() => openModal("contact")}>Contact</button></li>
          </ul>
        </nav>
      </header>

      {menuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}

      <main>
        <section className="hero-section" id="home">
          <div className="section-content">
            <div className="hero-details">
              <h2 className="title">Best Coffee</h2>
              <h3 className="subtitle">Make your day great with our special coffee</h3>
              <p className="description">Welcome to our coffee paradise, where every bean tells a story and every cup sparks joy.</p>
              <div className="buttons">
                <a href="#menu" className="btn">Order Now</a>
                <button className="btn" onClick={() => openModal("contact")}>Contact Us</button>
              </div>
            </div>
            <div className="hero-image-wrapper">
              <img src="/images/coffee-hero-section.png" alt="A cup of coffee" />
            </div>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <h2 className="section-title">Our Menu</h2>
          <div className="section-content">
            <ul className="menu-list">
              {menuItems.map((item) => (
                <li className="menu-item" key={item.name}>
                  <img src={item.image} alt={item.name} className="menu-image" />
                  <h3 className="name">{item.name}</h3>
                  <p className="text">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="testimonials-section" id="testimonials">
          <h2 className="section-title">Testimonials</h2>
          <div className="section-content">
            <div className="testimonial-slider">
              <div className="testimonial-card">
                <img src={testimonials[currentSlide].image} alt={testimonials[currentSlide].name} className="user-image" />
                <h3 className="name">{testimonials[currentSlide].name}</h3>
                <i className="feedback">"{testimonials[currentSlide].feedback}"</i>
              </div>
              <div className="slider-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${currentSlide === index ? "active" : ""}`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <h2 className="section-title">Gallery</h2>
          <div className="section-content">
            <ul className="gallery-list">
              {galleryImages.map((image, index) => (
                <li className="gallery-item" key={image}>
                  <img src={image} alt={`Gallery ${index + 1}`} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer-section">
        <div className="section-content">
          <p className="copyright-text">© 2026 Coffee Shop</p>
          <div className="social-link-list">
            <a href="#" className="social-link"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="social-link"><i className="fa-brands fa-x-twitter"></i></a>
            <p className="policy-text">
              <a href="#" className="policy-link">Privacy policy</a>
              <span className="separator">·</span>
              <a href="#" className="policy-link">Refund policy</a>
            </p>
          </div>
        </div>
      </footer>

      {activeModal === "about" && (
        <div className="react-overlay" onClick={closeModal}>
          <div className="overlay-panel" onClick={(e) => e.stopPropagation()}>
            <button className="overlay-close" onClick={closeModal} aria-label="Close">
              <i className="fa-solid fa-times"></i>
            </button>
            <div className="overlay-body">
              <div className="about-image-wrapper">
                <img src="/images/about-image.jpg" alt="About us" className="about-image" />
              </div>
              <div className="about-details">
                <h2 className="section-title">About Us</h2>
                <p className="text">
                  At Coffee House in Berndorf, Germany, we pride ourselves on being a go-to destination for coffee lovers and conversation seekers alike. We're dedicated to providing an exceptional coffee experience in a cozy and inviting atmosphere.
                </p>
                <div className="social-link-list">
                  <a href="#" className="social-link"><i className="fa-brands fa-facebook"></i></a>
                  <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
                  <a href="#" className="social-link"><i className="fa-brands fa-x-twitter"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModal === "contact" && (
        <div className="react-overlay" onClick={closeModal}>
          <div className="overlay-panel" onClick={(e) => e.stopPropagation()}>
            <button className="overlay-close" onClick={closeModal} aria-label="Close">
              <i className="fa-solid fa-times"></i>
            </button>
            <div className="overlay-body">
              <ul className="contact-info-list">
                <li className="contact-info"><i className="fa-solid fa-location-crosshairs"></i><p>123 Campsite Avenue, Wilderness, CA 98765</p></li>
                <li className="contact-info"><i className="fa-regular fa-envelope"></i><p>info@coffeeshopwebsite.com</p></li>
                <li className="contact-info"><i className="fa-solid fa-phone"></i><p>(885) 97-222-217</p></li>
                <li className="contact-info"><i className="fa-regular fa-clock"></i><p>Monday – Saturday: 6:00 AM – 9:00 PM</p></li>
                <li className="contact-info"><i className="fa-regular fa-clock"></i><p>Sunday: Closed</p></li>
                <li className="contact-info"><i className="fa-solid fa-globe"></i><p>www.coffeeshopwebsite.com</p></li>
              </ul>

              <form className="contact-form" onSubmit={handleSubmit}>
                <h2 className="section-title">Contact Us</h2>
                <input type="text" name="name" placeholder="Your name" className="form-input" value={formData.name} onChange={handleInputChange} required />
                <input type="email" name="email" placeholder="Your email" className="form-input" value={formData.email} onChange={handleInputChange} required />
                <textarea name="message" placeholder="Your message" className="form-input" value={formData.message} onChange={handleInputChange} required />
                <button type="submit" className="submit-btn">Submit</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
