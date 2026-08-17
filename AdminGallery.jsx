import AdminCrudPage from "./AdminCrudPage";

const fields = [
    { key: "alt", label: "Image description (alt text)" },
    { key: "image", label: "Image URL (e.g. /images/gallery-1.jpg)" },
];

function AdminGallery() {
    return (
        <AdminCrudPage
            collectionName="gallery"
            title="Gallery"
            fields={fields}
            emptyHint="No gallery images in Firestore yet — the site is showing the built-in defaults. Add some here to replace them."
        />
    );
}

export default AdminGallery;
