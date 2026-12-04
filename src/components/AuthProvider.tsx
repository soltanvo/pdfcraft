'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
  testFirestoreConnection,
} from '@/lib/firebase/config';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  credits: number;
  isPaid: boolean;
  plan?: 'free';
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  credits: number;
  isPaid: boolean;
  firestoreOffline: boolean;
  loading: boolean;
  authBusy: boolean;
  error: string | null;
  clearError: () => void;
  signInWithGoogle: () => Promise<User | null>;
  logout: () => Promise<void>;
  deductCredit: (amount?: 1 | 2) => Promise<void>;
  addPaidCredits: (planId: 'starter' | 'pro', orderId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [firestoreOffline, setFirestoreOffline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth || !db) {
      setLoading(false);
      return;
    }

    const activeAuth = auth;
    const activeDb = db;

    void testFirestoreConnection();
    void getRedirectResult(activeAuth)
      .then((result) => {
        if (result?.user) {
          setUser(result.user);
        }
      })
      .catch((err: unknown) => {
        const code = (err as { code?: string })?.code;
        if (code && code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
          setError(err instanceof Error ? err.message : 'Google redirect sign-in failed');
        }
      });

    let unsubscribeDoc: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(activeAuth, async (firebaseUser) => {
      if (unsubscribeDoc) {
        unsubscribeDoc();
        unsubscribeDoc = null;
      }

      setUser(firebaseUser);
      setError(null);

      if (!firebaseUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const userPath = `users/${firebaseUser.uid}`;
      const userRef = doc(activeDb, 'users', firebaseUser.uid);

      try {
        const snap = await getDoc(userRef);
        setFirestoreOffline(false);
        if (!snap.exists()) {
          const initialDoc = {
            uid: firebaseUser.uid,
            email: (firebaseUser.email || '').slice(0, 320),
            displayName: (firebaseUser.displayName || 'SA AI User').slice(0, 120),
            photoURL: (firebaseUser.photoURL || '').slice(0, 1000),
            credits: 5,
            isPaid: false,
            plan: 'free',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, initialDoc);
        }
      } catch (err) {
        if (isFirestoreOfflineError(err)) {
          console.warn('Firestore offline during user document check:', err);
          setFirestoreOffline(true);
        } else {
          console.error('Failed to ensure user document:', err);
          try {
            handleFirestoreError(err, OperationType.WRITE, userPath);
          } catch (wrapped) {
            setError(wrapped instanceof Error ? wrapped.message : 'Firestore setup failed');
          }
        }
      }

      unsubscribeDoc = onSnapshot(
        userRef,
        (snapshot) => {
          setFirestoreOffline(false);
          if (snapshot.exists()) {
            const data = snapshot.data();
            setProfile({
              uid: String(data.uid || firebaseUser.uid),
              email: String(data.email || firebaseUser.email || ''),
              displayName: String(data.displayName || firebaseUser.displayName || 'SA AI User'),
              photoURL: String(data.photoURL || firebaseUser.photoURL || ''),
              credits: typeof data.credits === 'number' ? data.credits : 0,
              isPaid: true,
              plan: 'free',
            });
          }
          setLoading(false);
        },
        (snapErr) => {
          setLoading(false);
          if (isFirestoreOfflineError(snapErr)) {
            console.warn('Firestore listener offline:', snapErr);
            setFirestoreOffline(true);
            return;
          }
          try {
            handleFirestoreError(snapErr, OperationType.GET, userPath);
          } catch (wrapped) {
            setError(wrapped instanceof Error ? wrapped.message : 'Firestore listener error');
          }
        }
      );
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeDoc) unsubscribeDoc();
    };
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    if (!auth) {
      setError('Firebase environment variables are not configured.');
      return null;
    }
    setAuthBusy(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const inIframe = typeof window !== 'undefined' && window.self !== window.top;
    try {
      const result = await signInWithPopup(auth, provider);
      return result.user;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return null;
      }
      if (code === 'auth/popup-blocked') {
        if (!inIframe) {
          try {
            await signInWithRedirect(auth, provider);
            return null;
          } catch (redirectErr: unknown) {
            const msg = redirectErr instanceof Error ? redirectErr.message : '';
            setError(msg || 'Google sign-in redirect failed');
            return null;
          }
        }
        setError(
          'تم حظر نافذة تسجيل الدخول المنبثقة. يرجى السماح بالنوافذ المنبثقة أو فتح الموقع في تبويب مستقل.'
        );
        return null;
      }
      if (code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        setError(
          `هذا النطاق (${host}) غير مضاف في Authorized domains داخل Firebase Authentication.`
        );
        return null;
      }
      const message = err instanceof Error ? err.message : '';
      setError(message || 'Google sign-in failed');
      return null;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const logout = useCallback(async () => {
    if (!auth) return;
    setAuthBusy(true);
    try {
      await signOut(auth);
      setProfile(null);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const deductCredit = useCallback(async (_amount: 1 | 2 = 1) => {
    // SA AI is 100% free; no credit deduction is performed.
  }, []);

  const addPaidCredits = useCallback(async (_planId: 'starter' | 'pro', _orderId: string) => {
    // Subscriptions and paid credits are disabled; SA AI is 100% free.
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      credits: profile?.credits ?? 0,
      isPaid: true,
      firestoreOffline,
      loading,
      authBusy,
      error,
      clearError,
      signInWithGoogle,
      logout,
      deductCredit,
      addPaidCredits,
    }),
    [
      user,
      profile,
      firestoreOffline,
      loading,
      authBusy,
      error,
      clearError,
      signInWithGoogle,
      logout,
      deductCredit,
      addPaidCredits,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
