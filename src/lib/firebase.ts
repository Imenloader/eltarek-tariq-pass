import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  getFirestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { LivePlatformTicket } from '../data/eltarekOperationsData';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Verbatim Validation Constants from firebase-blueprint.json
export const BLUEPRINT_CONSTRAINTS = {
  OWNER_ID_MAX_LEN: 128,
  OWNER_ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  TICKET_CODE_MIN_LEN: 3,
  TICKET_CODE_MAX_LEN: 40,
  TICKET_CODE_PATTERN: /^[A-Z0-9\-]+$/,
  BRANCH_ID_MIN_LEN: 2,
  BRANCH_ID_MAX_LEN: 32,
  BRANCH_ID_PATTERN: /^[A-Z0-9\-]+$/,
  BRANCH_NAME_MAX_LEN: 160,
  SUMMARY_MAX_LEN: 500,
  ALLOWED_TYPES: ['DEAL_PASSPORT', 'AUA_TRADE_IN', 'SERVICE_3S', 'B2B_FLEET', 'VOC_ESCALATION'] as const,
  ALLOWED_STATUSES: ['LOCKED_ACTIVE', 'ASSIGNED_SLA_15M', 'PDI_IN_PROGRESS', 'RESOLVED'] as const,
};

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

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function sanitizeTicketForBlueprint(ticket: LivePlatformTicket, uid: string) {
  const safeCode = ticket.id
    .toUpperCase()
    .replace(/[^A-Z0-9\-]/g, '-')
    .slice(0, BLUEPRINT_CONSTRAINTS.TICKET_CODE_MAX_LEN);
  const safeBranchId = ticket.branchId
    .toUpperCase()
    .replace(/[^A-Z0-9\-]/g, '-')
    .slice(0, BLUEPRINT_CONSTRAINTS.BRANCH_ID_MAX_LEN);

  return {
    docId: `${uid.slice(0, 40)}_${safeCode}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120),
    payload: {
      ownerId: uid.slice(0, BLUEPRINT_CONSTRAINTS.OWNER_ID_MAX_LEN),
      ticketCode: safeCode.length >= BLUEPRINT_CONSTRAINTS.TICKET_CODE_MIN_LEN ? safeCode : 'TP-2026-001',
      type: BLUEPRINT_CONSTRAINTS.ALLOWED_TYPES.includes(ticket.type) ? ticket.type : 'DEAL_PASSPORT',
      branchId: safeBranchId.length >= BLUEPRINT_CONSTRAINTS.BRANCH_ID_MIN_LEN ? safeBranchId : 'BR-13',
      branchNameAr: (ticket.branchNameAr || 'فرع الطارق').slice(0, BLUEPRINT_CONSTRAINTS.BRANCH_NAME_MAX_LEN),
      branchNameEn: (ticket.branchNameEn || 'El Tarek Branch').slice(0, BLUEPRINT_CONSTRAINTS.BRANCH_NAME_MAX_LEN),
      summaryAr: (ticket.summaryAr || 'تذكرة تشغيلية').slice(0, BLUEPRINT_CONSTRAINTS.SUMMARY_MAX_LEN),
      summaryEn: (ticket.summaryEn || 'Operational ticket').slice(0, BLUEPRINT_CONSTRAINTS.SUMMARY_MAX_LEN),
      amountEgp: Math.max(0, Math.min(100000000, Number(ticket.amountEgp) || 0)),
      status: BLUEPRINT_CONSTRAINTS.ALLOWED_STATUSES.includes(ticket.status) ? ticket.status : 'LOCKED_ACTIVE',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
  };
}

export async function savePlatformTicketToFirestore(ticket: LivePlatformTicket): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const { docId, payload } = sanitizeTicketForBlueprint(ticket, user.uid);
  const path = `tickets/${docId}`;
  try {
    await setDoc(doc(db, 'tickets', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updatePlatformTicketStatusInFirestore(
  ticketCode: string,
  status: LivePlatformTicket['status']
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeCode = ticketCode
    .toUpperCase()
    .replace(/[^A-Z0-9\-]/g, '-')
    .slice(0, BLUEPRINT_CONSTRAINTS.TICKET_CODE_MAX_LEN);
  const docId = `${user.uid.slice(0, 40)}_${safeCode}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120);
  const path = `tickets/${docId}`;
  try {
    await updateDoc(doc(db, 'tickets', docId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function loadUserTicketsFromFirestore(uid: string): Promise<LivePlatformTicket[]> {
  if (!uid) return [];
  const path = 'tickets';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(30));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.ticketCode || d.id),
        createdAt: 'محفوظ سحابياً · Cloud Synced',
        type: data.type || 'DEAL_PASSPORT',
        customerName: auth.currentUser?.displayName || 'عميل موثق · Verified User',
        customerPhone: 'PDPL-Protected',
        branchId: String(data.branchId || 'BR-13'),
        branchNameAr: String(data.branchNameAr || ''),
        branchNameEn: String(data.branchNameEn || ''),
        summaryAr: String(data.summaryAr || ''),
        summaryEn: String(data.summaryEn || ''),
        amountEgp: Number(data.amountEgp || 0),
        status: data.status || 'LOCKED_ACTIVE',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
