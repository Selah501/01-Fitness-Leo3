import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAy_cD-G2bHeE-lZc1lvIIbjHa_wCYxD50",
    authDomain: "fitness-leo3-2026-v1.firebaseapp.com",
    projectId: "fitness-leo3-2026-v1",
    storageBucket: "fitness-leo3-2026-v1.firebasestorage.app",
    messagingSenderId: "490423681879",
    appId: "1:490423681879:web:12fc21db0b2abd1e5ff412"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const loginAnonymously = async () => {
    try {
        const userCredential = await signInAnonymously(auth);
        return userCredential.user;
    } catch (error) {
        console.error("Auth Error:", error);
        return null;
    }
};
