import { useState } from "react";

function ContactOverlay({ isActive, onClose }) {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // No backend wired up yet — this just resets the form for now.
        console.log("Contact form submitted:", form);
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <div className={`overlay ${isActive ? "active" : ""}`} id="overlay-contact">
            <div className="overlay-panel">
                <a href="#" className="overlay-close" aria-label="Close" onClick={(e) => { e.preventDefault(); onClose(); }}>
                    <i className="fa-solid fa-times"></i>
                </a>
                <div className="overlay-body">
                    <ul className="contact-info-list">
                        <li className="contact-info">
                            <i className="fa-solid fa-location-crosshairs"></i>
                            <p>123 Campsite Avenue, Wilderness, CA 98765</p>
                        </li>
                        <li className="contact-info">
                            <i className="fa-regular fa-envelope"></i>
                            <p>info@coffeeshopwebsite.com</p>
                        </li>
                        <li className="contact-info">
                            <i className="fa-solid fa-phone"></i>
                            <p>(885) 97-222-217</p>
                        </li>
                        <li className="contact-info">
                            <i className="fa-regular fa-clock"></i>
                            <p>Monday – Saturday: 6:00 AM – 9:00 PM</p>
                        </li>
                        <li className="contact-info">
                            <i className="fa-regular fa-clock"></i>
                            <p>Sunday: Closed</p>
                        </li>
                        <li className="contact-info">
                            <i className="fa-solid fa-globe"></i>
                            <p>www.coffeeshopwebsite.com</p>
                        </li>
                    </ul>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h2 className="section-title">Contact Us</h2>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your name"
                            className="form-input"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your email"
                            className="form-input"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Your message"
                            className="form-input"
                            value={form.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <button type="submit" className="submit-btn">Submit</button>
                    </form>
                </div>
            </div>
            <a href="#" className="overlay-backdrop" aria-label="Close overlay" onClick={(e) => { e.preventDefault(); onClose(); }}></a>
        </div>
    );
}

export default ContactOverlay;
