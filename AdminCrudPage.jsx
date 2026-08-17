import { useState } from "react";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import { useCrud } from "../../hooks/useCrud";

/**
 * Generic list + add/edit/delete form for one Firestore collection.
 * `fields` describes the shape of each item, e.g.:
 *   [{ key: "name", label: "Name" }, { key: "text", label: "Description", type: "textarea" }]
 */
function AdminCrudPage({ collectionName, title, fields, emptyHint }) {
    const { data, loading } = useFirestoreCollection(collectionName);
    const { addItem, updateItem, removeItem } = useCrud(collectionName);

    const emptyForm = Object.fromEntries(fields.map((f) => [f.key, ""]));
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function startEdit(item) {
        setEditingId(item.id);
        setForm(Object.fromEntries(fields.map((f) => [f.key, item[f.key] || ""])));
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function cancelEdit() {
        setEditingId(null);
        setForm(emptyForm);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSaving(true);
        try {
            if (editingId) {
                await updateItem(editingId, form);
            } else {
                await addItem(form);
            }
            setForm(emptyForm);
            setEditingId(null);
        } catch (err) {
            setError("Something went wrong saving that. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this item? This can't be undone.")) return;
        await removeItem(id);
        if (editingId === id) cancelEdit();
    }

    return (
        <div className="admin-page">
            <h2 className="admin-page-title">{title}</h2>

            <form className="admin-form" onSubmit={handleSubmit}>
                {fields.map((f) =>
                    f.type === "textarea" ? (
                        <textarea
                            key={f.key}
                            name={f.key}
                            placeholder={f.label}
                            className="form-input"
                            value={form[f.key]}
                            onChange={handleChange}
                            required
                        />
                    ) : (
                        <input
                            key={f.key}
                            type="text"
                            name={f.key}
                            placeholder={f.label}
                            className="form-input"
                            value={form[f.key]}
                            onChange={handleChange}
                            required
                        />
                    )
                )}

                {error && <p className="auth-error">{error}</p>}

                <div className="admin-form-actions">
                    <button type="submit" className="submit-btn" disabled={saving}>
                        {saving ? "Saving…" : editingId ? "Save Changes" : "Add Item"}
                    </button>
                    {editingId && (
                        <button type="button" className="admin-cancel-btn" onClick={cancelEdit}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="admin-list">
                {loading && <p className="text">Loading…</p>}
                {!loading && data.length === 0 && (
                    <p className="text">{emptyHint || "Nothing here yet — add your first item above."}</p>
                )}

                {!loading &&
                    data.map((item) => (
                        <div className="admin-list-row" key={item.id}>
                            {item.image && (
                                <img src={item.image} alt="" className="admin-list-thumb" />
                            )}
                            <div className="admin-list-info">
                                {fields
                                    .filter((f) => f.key !== "image")
                                    .map((f) => (
                                        <p key={f.key} className={f.key === fields[0].key ? "admin-list-title" : "admin-list-text"}>
                                            {item[f.key]}
                                        </p>
                                    ))}
                            </div>
                            <div className="admin-list-actions">
                                <button className="admin-icon-btn" onClick={() => startEdit(item)} aria-label="Edit">
                                    <i className="fa-solid fa-pen"></i>
                                </button>
                                <button className="admin-icon-btn admin-icon-btn-danger" onClick={() => handleDelete(item.id)} aria-label="Delete">
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
}

export default AdminCrudPage;
