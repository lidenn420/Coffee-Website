import { NavLink, Outlet, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AdminLayout() {
    const { currentUser, logout } = useAuth();

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <Link to="/" className="admin-logo">
                    <h2 className="logo-text">☕️ Coffee</h2>
                </Link>
                <p className="admin-welcome">Hi, {currentUser?.displayName || currentUser?.email}</p>

                <nav className="admin-nav">
                    <NavLink to="/admin/menu" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
                        <i className="fa-solid fa-mug-hot"></i> Menu
                    </NavLink>
                    <NavLink to="/admin/testimonials" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
                        <i className="fa-solid fa-comment"></i> Testimonials
                    </NavLink>
                    <NavLink to="/admin/gallery" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
                        <i className="fa-solid fa-images"></i> Gallery
                    </NavLink>
                </nav>

                <div className="admin-sidebar-footer">
                    <Link to="/" className="admin-nav-link">
                        <i className="fa-solid fa-arrow-left"></i> View site
                    </Link>
                    <button className="admin-nav-link admin-logout-btn" onClick={logout}>
                        <i className="fa-solid fa-right-from-bracket"></i> Log Out
                    </button>
                </div>
            </aside>

            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;
