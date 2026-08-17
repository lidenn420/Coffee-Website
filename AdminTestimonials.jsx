import AdminCrudPage from "./AdminCrudPage";

const fields = [
    { key: "name", label: "Customer name" },
    { key: "feedback", label: "Testimonial text", type: "textarea" },
    { key: "image", label: "Photo URL (e.g. /images/user-1.jpg)" },
];

function AdminTestimonials() {
    return (
        <AdminCrudPage
            collectionName="testimonials"
            title="Testimonials"
            fields={fields}
            emptyHint="No testimonials in Firestore yet — the site is showing the built-in defaults. Add some here to replace them."
        />
    );
}

export default AdminTestimonials;
