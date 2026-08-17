import AdminCrudPage from "./AdminCrudPage";

const fields = [
    { key: "name", label: "Item name (e.g. Hot Beverages)" },
    { key: "text", label: "Short description", type: "textarea" },
    { key: "image", label: "Image URL (e.g. /images/hot-beverages.png)" },
];

function AdminMenu() {
    return (
        <AdminCrudPage
            collectionName="menuItems"
            title="Menu Items"
            fields={fields}
            emptyHint="No menu items in Firestore yet — the site is showing the built-in defaults. Add items here to replace them."
        />
    );
}

export default AdminMenu;
