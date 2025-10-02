
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAzZBzkruPqT5tU3jyHpV432vdoFdlC9YM",
    authDomain: "movie-library-86d65.firebaseapp.com",
    projectId: "movie-library-86d65",
    storageBucket: "movie-library-86d65.firebasestorage.app",
    messagingSenderId: "347915717831",
    appId: "1:347915717831:web:d045edd2050f967a9802e2",
    measurementId: "G-73DYKJTR4W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();