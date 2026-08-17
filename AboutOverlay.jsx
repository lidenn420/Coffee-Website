function AboutOverlay({ isActive, onClose }) {
    return (
        <div className={`overlay ${isActive ? "active" : ""}`} id="overlay-about">
            <div className="overlay-panel">
                <a href="#" className="overlay-close" aria-label="Close" onClick={(e) => { e.preventDefault(); onClose(); }}>
                    <i className="fa-solid fa-times"></i>
                </a>
                <div className="overlay-body">
                    <div className="about-image-wrapper">
                        <img src="/images/about-image.jpg" alt="About us" className="about-image" />
                    </div>
                    <div className="about-details">
                        <h2 className="section-title">About Us</h2>
                        <p className="text">
                            At Coffee House in Berndorf, Germany, we pride ourselves on being a go-to destination for coffee lovers and conversation seekers alike. We're dedicated to providing an exceptional coffee experience in a cozy and inviting atmosphere, where guests can relax,
                            unwind, and enjoy their time in comfort.
                        </p>
                        <div className="social-link-list">
                            <a href="#" className="social-link" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
                            <a href="#" className="social-link" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#" className="social-link" aria-label="X / Twitter"><i className="fa-brands fa-x-twitter"></i></a>
                        </div>
                    </div>
                </div>
            </div>
            <a href="#" className="overlay-backdrop" aria-label="Close overlay" onClick={(e) => { e.preventDefault(); onClose(); }}></a>
        </div>
    );
}

export default AboutOverlay;
