import { initializeApp } from "firebase/app";

//Authentication Services from firebase
import { getAuth } from "firebase/auth";

//Database services from firebase
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpkBMEScejuWFQmHGEThIw83rO3yspDko",
  authDomain: "music-application-cbbb0.firebaseapp.com",
  projectId: "music-application-cbbb0",
  storageBucket: "music-application-cbbb0.firebasestorage.app",
  messagingSenderId: "703418770450",
  appId: "1:703418770450:web:e65a98bb701ef414d664cb"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export let __AUTH= getAuth(firebaseApp);
export let __DB= getFirestore(firebaseApp);
export default firebaseApp;