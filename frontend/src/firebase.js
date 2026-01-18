// Firebase initialization and auth helpers
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { getDatabase, ref, push } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyBCl44D8Kei3H63CHgxZ6v64QALLQLORk4',
  authDomain: 'ride-now-b6fef.firebaseapp.com',
  projectId: 'ride-now-b6fef',
  storageBucket: 'ride-now-b6fef.firebasestorage.app',
  messagingSenderId: '585211063562',
  appId: '1:585211063562:web:201fbf7066367d63a59ef3',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export const signInWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const signUpWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const updateProfileInfo = (user, data) => updateProfile(user, data);

export const signOutUser = () => signOut(auth);

export const onAuthStateChangedListener = (cb) => onAuthStateChanged(auth, cb);

export const getCurrentUser = () => auth.currentUser;

// Help form / support requests
export const submitHelpRequest = (data) => push(ref(db, 'helpRequests'), data);

export default auth;
