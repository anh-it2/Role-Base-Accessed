// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA36T1s-Cju11zweseb2IkIEhePB3OjqHc",
  authDomain: "authapp-bb405.firebaseapp.com",
  projectId: "authapp-bb405",
  storageBucket: "authapp-bb405.firebasestorage.app",
  messagingSenderId: "997833143396",
  appId: "1:997833143396:web:5a544ec84ea1fd1bbbdb71",
  measurementId: "G-153D8MYRN4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)