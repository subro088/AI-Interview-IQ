
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "fir-aead3.firebaseapp.com",
  projectId: "fir-aead3",
  storageBucket: "fir-aead3.firebasestorage.app",
  messagingSenderId: "927221301184",
  appId: "1:927221301184:web:eec560f624fe8b87865225"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export { auth, provider } 