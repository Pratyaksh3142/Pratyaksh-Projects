import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyBgSeAtrBh3XA65T4sRBltL7RJxqFcj3Ko',
  authDomain: 'pratyaksh-raj.firebaseapp.com',
  projectId: 'pratyaksh-raj',
  storageBucket: 'pratyaksh-raj.firebasestorage.app',
  messagingSenderId: '302686243415',
  appId: '1:302686243415:web:73c08d247fc3c3e04fb112',
  measurementId: 'G-WLJ7G88D8S',
};

export const app = initializeApp(firebaseConfig);

// Guard Analytics so ad-blockers, SSR, or unsupported environments never throw
export const analyticsPromise =
  typeof window !== 'undefined'
    ? isSupported()
        .then((ok) => (ok ? getAnalytics(app) : null))
        .catch(() => null)
    : Promise.resolve(null);
