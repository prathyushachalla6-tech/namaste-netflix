// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDUkPNYOaetrG84v6kXQadoSvdnyjP0-A8',
  authDomain: 'netflixgpt-add70.firebaseapp.com',
  projectId: 'netflixgpt-add70',
  storageBucket: 'netflixgpt-add70.firebasestorage.app',
  messagingSenderId: '746161037507',
  appId: '1:746161037507:web:65a49ac8db7f762ec14276',
  measurementId: 'G-49HJJJBKTJ'
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth = getAuth()
