// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"; 
import {
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyAczKKkrCFUiQ4m608_jk2FaBLm8W2boFk",
  authDomain: "fir-project-1ef83.firebaseapp.com",
  projectId: "fir-project-1ef83",
  storageBucket: "fir-project-1ef83.firebasestorage.app",
  messagingSenderId: "915896766418",
  appId: "1:915896766418:web:52611c88ecdca0445d820b",
  measurementId: "G-Z428QBZZCE"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});