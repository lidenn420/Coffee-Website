import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import staticMenuItems from "../data/menuItems";

function Menu() {
    const { data, loading } = useFirestoreCollection("menuItems");
    // Falls back to the built-in defaults until an admin adds real items in Firestore.
    const items = !loading && data.length > 0 ? data : staticMenuItems;

    return (
        <section className="menu-section" id="menu">
            <h2 className="section-title">Our Menu</h2>
            <div className="section-content">
                <ul className="menu-list">
                    {items.map((item) => (
                        <li className="menu-item" key={item.id}>
                            <img src={item.image} alt={item.name} className="menu-image" />
                            <h3 className="name">{item.name}</h3>
                            <p className="text">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Menu;
