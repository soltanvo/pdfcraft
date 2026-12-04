import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  type Firestore,
} from 'firebase/firestore';
import defaultFirebaseConfig from '../../../firebase-applet-config.json';

function sanitizeEnv(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^["']+|["']+$/g, '').trim();
}

const envApiKey = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_API_KEY);
const envAuthDomain = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN);
const envProjectId = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
const envStorageBucket = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET);
const envMessagingSenderId = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID);
const envAppId = sanitizeEnv(process.env.NEXT_PUBLIC_FIREBASE_APP_ID);

const hasEnvApiKey = Boolean(envApiKey);

const firebaseConfig: FirebaseOptions = hasEnvApiKey
  ? {
      apiKey: envApiKey,
      authDomain:
        envAuthDomain || (typeof window !== 'undefined' ? window.location.host : 'sa-ai-roan.vercel.app'),
      projectId: envProjectId || 'as-pdf-78355',
      storageBucket: envStorageBucket || `${envProjectId || 'as-pdf-78355'}.firebasestorage.app`,
      ...(envMessagingSenderId ? { messagingSenderId: envMessagingSenderId } : {}),
      ...(envAppId ? { appId: envAppId } : {}),
    }
  : {
      apiKey: sanitizeEnv(defaultFirebaseConfig.apiKey),
      authDomain: sanitizeEnv(defaultFirebaseConfig.authDomain),
      projectId: sanitizeEnv(defaultFirebaseConfig.projectId),
      storageBucket: sanitizeEnv(defaultFirebaseConfig.storageBucket),
      messagingSenderId: sanitizeEnv(defaultFirebaseConfig.messagingSenderId),
      appId: sanitizeEnv(defaultFirebaseConfig.appId),
    };

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId
);

export const firebaseApp: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth: Auth = getAuth(firebaseApp);

function createFirestoreInstance(app: FirebaseApp, databaseId?: string): Firestore {
  try {
    return databaseId
      ? initializeFirestore(app, { experimentalForceLongPolling: true }, databaseId)
      : initializeFirestore(app, { experimentalForceLongPolling: true });
  } catch {
    return databaseId ? getFirestore(app, databaseId) : getFirestore(app);
  }
}

// Use default Firestore DB for as-pdf-78355 when env API key is set; use provisioned DB ID for fallback project config
export const db: Firestore = hasEnvApiKey
  ? createFirestoreInstance(firebaseApp)
  : createFirestoreInstance(firebaseApp, defaultFirebaseConfig.firestoreDatabaseId);

export function isFirestoreOfflineError(error: unknown): boolean {
  const code = (error as { code?: string })?.code;
  const message = error instanceof Error ? error.message : String(error ?? '');
  return (
    code === 'unavailable' ||
    /client is offline|failed to get document because the client is offline|network|offline/i.test(
      message
    )
  );
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;

export async function testFirestoreConnection(): Promise<void> {
  if (connectionTested || typeof window === 'undefined') return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore connection check: client is offline.');
    }
  }
}
