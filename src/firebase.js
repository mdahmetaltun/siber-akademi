/* Firebase: kimlik doğrulama (e-posta/parola ve Google) ve isteğe bağlı analitik. */
import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import {
  getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence,
  onAuthStateChanged, signOut, getRedirectResult,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  updateProfile, signInWithPopup, signInWithRedirect
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAVZtyJxXYYyDLlBXCu8gwyeuKVRjw3RUo',
  authDomain: 'cyberbiosecurity-portal.firebaseapp.com',
  projectId: 'cyberbiosecurity-portal',
  storageBucket: 'cyberbiosecurity-portal.firebasestorage.app',
  messagingSenderId: '295934950761',
  appId: '1:295934950761:web:67f72b932a900db15191f8',
  measurementId: 'G-H2Z3CMVEB7'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => {});

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

/* Analitik destekleniyorsa (ör. engelleme yoksa) sessizce başlat. */
isSupported().then(ok => { if (ok) getAnalytics(app); }).catch(() => {});

export {
  onAuthStateChanged, signOut, getRedirectResult,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  updateProfile, signInWithPopup, signInWithRedirect
};

export const userInfo = u => (u ? { uid: u.uid, email: u.email || '', name: u.displayName || '' } : null);

/* Firebase hata kodları → [Türkçe, İngilizce] */
const ERRORS = {
  'auth/operation-not-allowed': ['Bu giriş yöntemi Firebase konsolunda etkin değil.', 'This sign-in method is not enabled in the Firebase console.'],
  'auth/unauthorized-domain': ['Bu alan adı Firebase kimlik doğrulamasında yetkili değil.', 'This domain is not authorised in Firebase Authentication.'],
  'auth/invalid-email': ['E-posta adresi geçerli görünmüyor.', 'That email address does not look valid.'],
  'auth/invalid-credential': ['E-posta veya parola hatalı.', 'Incorrect email or password.'],
  'auth/wrong-password': ['Parola hatalı.', 'Incorrect password.'],
  'auth/user-not-found': ['Bu e-posta ile kayıtlı hesap yok.', 'No account is registered with this email.'],
  'auth/user-disabled': ['Bu hesap devre dışı bırakılmış.', 'This account has been disabled.'],
  'auth/email-already-in-use': ['Bu e-posta zaten kullanılıyor; giriş yapmayı deneyin.', 'This email is already in use; try signing in.'],
  'auth/weak-password': ['Parola en az 6 karakter olmalı.', 'The password must be at least 6 characters.'],
  'auth/missing-password': ['Parolayı girin.', 'Enter your password.'],
  'auth/missing-email': ['E-posta adresini girin.', 'Enter your email address.'],
  'auth/too-many-requests': ['Çok fazla deneme yapıldı; biraz sonra yeniden deneyin.', 'Too many attempts; try again in a little while.'],
  'auth/network-request-failed': ['Ağa ulaşılamadı; bağlantınızı kontrol edip yeniden deneyin.', 'Could not reach the network; check your connection and try again.'],
  'auth/popup-blocked': ['Google penceresi engellendi.', 'The Google window was blocked.'],
  'auth/popup-closed-by-user': ['', ''],
  'auth/cancelled-popup-request': ['', ''],
  'auth/account-exists-with-different-credential': ['Bu e-posta başka bir giriş yöntemiyle kayıtlı.', 'This email is registered with a different sign-in method.']
};
export const authError = code => ERRORS[code] || ['Bir şeyler ters gitti; lütfen yeniden deneyin.', 'Something went wrong; please try again.'];
