function Hero({ onOpenOverlay }) {
    return (
        <section className="hero-section">
            <div className="section-content">
                <div className="hero-details">
                    <h2 className="title">Best Coffee</h2>
                    <h3 className="subtitle">Make your day great with our special coffee</h3>
                    <p className="description">Welcome to our coffee paradise, where every bean tells a story and every cup sparks joy.</p>
                    <div className="buttons">
                        <a href="#menu" className="btn">Order Now</a>
                        <a
                            href="#overlay-contact"
                            className="btn"
                            onClick={(e) => { e.preventDefault(); onOpenOverlay("contact"); }}
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
                <div className="hero-image-wrapper">
                    <img src="/images/coffee-hero-section.png" alt="A cup of coffee" />
                </div>
            </div>
        </section>
    );
}

export default Hero;
