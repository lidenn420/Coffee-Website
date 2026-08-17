import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import staticGallery from "../data/gallery";

function Gallery() {
    const { data, loading } = useFirestoreCollection("gallery");
    const items = !loading && data.length > 0 ? data : staticGallery;

    return (
        <section className="gallery-section" id="gallery">
            <h2 className="section-title">Gallery</h2>
            <div className="section-content">
                <ul className="gallery-list">
                    {items.map((item) => (
                        <li className="gallery-item" key={item.id}>
                            <img src={item.image} alt={item.alt} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Gallery;
