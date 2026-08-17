import { createContext, useContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    onAuthStateChanged,
    updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [role, setRole] = useState(null); // "admin" | "user" | null
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);
            if (user) {
                const snap = await getDoc(doc(db, "users", user.uid));
                setRole(snap.exists() ? snap.data().role || "user" : "user");
            } else {
                setRole(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    async function register(name, email, password) {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        if (name) {
            await updateProfile(credential.user, { displayName: name });
        }
        // Every new account starts as a regular "user". Promote someone to
        // "admin" by editing their document in Firestore → users/{uid} → role.
        await setDoc(doc(db, "users", credential.user.uid), {
            name,
            email,
            role: "user",
            createdAt: new Date().toISOString(),
        });
        setRole("user");
        return credential.user;
    }

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function logout() {
        return signOut(auth);
    }

    function resetPassword(email) {
        return sendPasswordResetEmail(auth, email);
    }

    const value = {
        currentUser,
        role,
        isAdmin: role === "admin",
        register,
        login,
        logout,
        resetPassword,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
