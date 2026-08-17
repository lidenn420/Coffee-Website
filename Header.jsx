import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header({ onOpenOverlay, onCloseNav, onOpenNav }) {
    const { currentUser, isAdmin, logout } = useAuth();

    return (
        <header>
            <nav className="navbar section-content">
                <a href="#" className="nav-logo">
                    <h2 className="logo-text">☕️ Coffee</h2>
                </a>

                <ul className="nav-menu">
                    <i
                        className="menu-close-label fas fa-times"
                        aria-label="Close menu"
                        onClick={onCloseNav}
                    ></i>

                    <li className="nav-item">
                        <a href="#" className="nav-link" onClick={onCloseNav}>Home</a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#overlay-about"
                            className="nav-link"
                            onClick={(e) => {
                                e.preventDefault();
                                onCloseNav();
                                onOpenOverlay("about");
                            }}
                        >
                            About
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="#menu" className="nav-link" onClick={onCloseNav}>Menu</a>
                    </li>
                    <li className="nav-item">
                        <a href="#testimonials" className="nav-link" onClick={onCloseNav}>Testimonials</a>
                    </li>
                    <li className="nav-item">
                        <a href="#gallery" className="nav-link" onClick={onCloseNav}>Gallery</a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#overlay-contact"
                            className="nav-link"
                            onClick={(e) => {
                                e.preventDefault();
                                onCloseNav();
                                onOpenOverlay("contact");
                            }}
                        >
                            Contact
                        </a>
                    </li>
                    {isAdmin && (
                        <li className="nav-item">
                            <Link to="/admin" className="nav-link" onClick={onCloseNav}>
                                Admin
                            </Link>
                        </li>
                    )}
                    <li className="nav-item">
                        {currentUser ? (
                            <a
                                href="#"
                                className="nav-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onCloseNav();
                                    logout();
                                }}
                            >
                                Log Out
                            </a>
                        ) : (
                            <Link to="/login" className="nav-link" onClick={onCloseNav}>
                                Log In
                            </Link>
                        )}
                    </li>
                </ul>

                <i
                    className="menu-open-label fas fa-bars"
                    aria-label="Open menu"
                    onClick={onOpenNav}
                ></i>
            </nav>
        </header>
    );
}

export default Header;

