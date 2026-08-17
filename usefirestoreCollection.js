import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";

/**
 * Subscribes to a Firestore collection in real time.
 * Returns { data, loading } where data is an array of docs with `id` included.
 */
export function useFirestoreCollection(collectionName, orderField = "createdAt") {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, collectionName), orderBy(orderField, "asc"));
        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                setData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
                setLoading(false);
            },
            () => {
                // If the collection doesn't exist yet or ordering field is missing,
                // fall back to an unordered read instead of erroring out.
                const unorderedUnsub = onSnapshot(collection(db, collectionName), (snap) => {
                    setData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
                    setLoading(false);
                });
                return unorderedUnsub;
            }
        );
        return unsubscribe;
    }, [collectionName, orderField]);

    return { data, loading };
}