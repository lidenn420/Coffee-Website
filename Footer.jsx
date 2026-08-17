function Footer() {
    return (
        <footer className="footer-section">
            <div className="section-content">
                <p className="copyright-text">© 2026 Coffee Shop</p>
                <div className="social-link-list">
                    <a href="#" className="social-link" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
                    <a href="#" className="social-link" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                    <a href="#" className="social-link" aria-label="X / Twitter"><i className="fa-brands fa-x-twitter"></i></a>
                    <p className="policy-text">
                        <a href="#" className="policy-link">Privacy policy</a>
                        <span className="separator">·</span>
                        <a href="#" className="policy-link">Refund policy</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
