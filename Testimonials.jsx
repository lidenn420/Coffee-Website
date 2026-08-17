import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import staticTestimonials from "../data/testimonials";

function Testimonials() {
    const { data, loading } = useFirestoreCollection("testimonials");
    const items = !loading && data.length > 0 ? data : staticTestimonials;

    return (
        <section className="testimonials-section" id="testimonials">
            <h2 className="section-title">Testimonials</h2>
            <div className="section-content">
                <div className="slider-container">
                    <div className="testimonials-track">
                        {items.map((t) => (
                            <div className="testimonial-card" id={t.id} key={t.id}>
                                <img src={t.image} alt={t.name} className="user-image" />
                                <h3 className="name">{t.name}</h3>
                                <i className="feedback">"{t.feedback}"</i>
                            </div>
                        ))}
                    </div>
                    <div className="slider-dots">
                        {items.map((t) => (
                            <a href={`#${t.id}`} className="dot" aria-label={`Go to ${t.name}'s testimonial`} key={t.id}></a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
