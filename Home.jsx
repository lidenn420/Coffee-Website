import { useState } from "react";
import Header from "../components/Header";
import AboutOverlay from "../components/AboutOverlay";
import ContactOverlay from "../components/ContactOverlay";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

function Home() {
    const [navOpen, setNavOpen] = useState(false);
    const [activeOverlay, setActiveOverlay] = useState(null); // null | "about" | "contact"

    const openOverlay = (name) => setActiveOverlay(name);
    const closeOverlay = () => setActiveOverlay(null);
    const closeNav = () => setNavOpen(false);

    return (
        <div className={navOpen ? "nav-open" : ""}>
            <AboutOverlay isActive={activeOverlay === "about"} onClose={closeOverlay} />
            <ContactOverlay isActive={activeOverlay === "contact"} onClose={closeOverlay} />

            <div className="nav-overlay" onClick={closeNav}></div>

            <Header onOpenOverlay={openOverlay} onCloseNav={closeNav} onOpenNav={() => setNavOpen(true)} />

            <main>
                <Hero onOpenOverlay={openOverlay} />
                <Menu />
                <Testimonials />
                <Gallery />
            </main>

            <Footer />
        </div>
    );
}

export default Home;
