import { collection, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

/**
 * Returns add/update/remove helpers scoped to one Firestore collection.
 * Keeps admin pages from repeating the same Firestore boilerplate.
 */
export function useCrud(collectionName) {
    function addItem(data) {
        return addDoc(collection(db, collectionName), {
            ...data,
            createdAt: new Date().toISOString(),
        });
    }

    function updateItem(id, data) {
        return updateDoc(doc(db, collectionName, id), data);
    }

    function removeItem(id) {
        return deleteDoc(doc(db, collectionName, id));
    }

    return { addItem, updateItem, removeItem };
}