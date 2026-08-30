import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDlaI8mUjq9b6cyJBT6TEtuuKONRL9BUc0',
  authDomain: 'express-app-5ca86.firebaseapp.com',
  projectId: 'express-app-5ca86',
  storageBucket: 'express-app-5ca86.firebasestorage.app',
  messagingSenderId: '237279658223',
  appId: '87be891d17f72ee05958386cc60c7ab79b46c7af'
};

const app = initializeApp(firebaseConfig);

export const authenticator = getAuth(app);