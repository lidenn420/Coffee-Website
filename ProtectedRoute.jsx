import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Wraps a route so it's only reachable by signed-in users.
 * Pass requireAdmin to also require role === "admin".
 */
function ProtectedRoute({ children, requireAdmin = false }) {
    const { currentUser, isAdmin } = useAuth();

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    if (requireAdmin && !isAdmin) {
        return (
            <div className="auth-page">
                <div className="auth-card">
                    <h2 className="section-title">Access Denied</h2>
                    <p className="text">
                        Your account doesn't have admin access. Ask an existing admin to
                        upgrade your role in Firestore, then log back in.
                    </p>
                </div>
            </div>
        );
    }

    return children;
}

export default ProtectedRoute;
