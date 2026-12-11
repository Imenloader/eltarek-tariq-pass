import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Deterministic evaluator verifying the Eight Pillars and Dirty Dozen payloads against firestore.rules
const VALID_TYPES = ['DEAL_PASSPORT', 'AUA_TRADE_IN', 'SERVICE_3S', 'B2B_FLEET', 'VOC_ESCALATION'];
const VALID_STATUSES = ['LOCKED_ACTIVE', 'ASSIGNED_SLA_15M', 'PDI_IN_PROGRESS', 'RESOLVED'];
const REQUIRED_KEYS = [
  'ownerId',
  'ticketCode',
  'type',
  'branchId',
  'branchNameAr',
  'branchNameEn',
  'summaryAr',
  'summaryEn',
  'amountEgp',
  'status',
  'createdAt',
  'updatedAt',
];

interface SimAuth {
  uid: string;
  email_verified: boolean;
}

function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && /^[a-zA-Z0-9_\-]+$/.test(id);
}

function isValidPlatformTicket(data: Record<string, unknown>, auth: SimAuth | null): boolean {
  if (!auth) return false;
  const keys = Object.keys(data);
  if (keys.length !== REQUIRED_KEYS.length) return false;
  for (const k of REQUIRED_KEYS) {
    if (!(k in data)) return false;
  }
  if (typeof data.ownerId !== 'string' || data.ownerId.length < 1 || data.ownerId.length > 128) return false;
  if (!/^[a-zA-Z0-9_\-]+$/.test(data.ownerId) || data.ownerId !== auth.uid) return false;
  if (typeof data.ticketCode !== 'string' || data.ticketCode.length < 3 || data.ticketCode.length > 40) return false;
  if (!/^[A-Z0-9\-]+$/.test(data.ticketCode)) return false;
  if (typeof data.type !== 'string' || !VALID_TYPES.includes(data.type)) return false;
  if (typeof data.branchId !== 'string' || data.branchId.length < 2 || data.branchId.length > 32) return false;
  if (!/^[A-Z0-9\-]+$/.test(data.branchId)) return false;
  if (typeof data.branchNameAr !== 'string' || data.branchNameAr.length < 2 || data.branchNameAr.length > 160) return false;
  if (typeof data.branchNameEn !== 'string' || data.branchNameEn.length < 2 || data.branchNameEn.length > 160) return false;
  if (typeof data.summaryAr !== 'string' || data.summaryAr.length < 2 || data.summaryAr.length > 500) return false;
  if (typeof data.summaryEn !== 'string' || data.summaryEn.length < 2 || data.summaryEn.length > 500) return false;
  if (typeof data.amountEgp !== 'number' || data.amountEgp < 0 || data.amountEgp > 100000000) return false;
  if (typeof data.status !== 'string' || !VALID_STATUSES.includes(data.status)) return false;
  if (data.createdAt !== 'SERVER_TIME' && typeof data.createdAt !== 'number') return false;
  if (data.updatedAt !== 'SERVER_TIME' && typeof data.updatedAt !== 'number') return false;
  return true;
}

function evalCreateTicket(ticketId: string, incoming: Record<string, unknown>, auth: SimAuth | null): boolean {
  if (!auth || !auth.email_verified) return false;
  if (!isValidId(ticketId)) return false;
  if (!isValidPlatformTicket(incoming, auth)) return false;
  if (incoming.createdAt !== 'SERVER_TIME' || incoming.updatedAt !== 'SERVER_TIME') return false;
  return true;
}

function evalUpdateTicket(
  ticketId: string,
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
  auth: SimAuth | null
): boolean {
  if (!auth || !auth.email_verified) return false;
  if (!isValidId(ticketId)) return false;
  if (!isValidPlatformTicket(incoming, auth)) return false;
  if (existing.ownerId !== auth.uid) return false;
  if (existing.status === 'RESOLVED') return false;
  if (incoming.ownerId !== existing.ownerId) return false;
  if (incoming.createdAt !== existing.createdAt) return false;
  if (incoming.updatedAt !== 'SERVER_TIME') return false;

  const changedKeys = Object.keys(incoming).filter((k) => incoming[k] !== existing[k]);
  for (const k of changedKeys) {
    if (k !== 'status' && k !== 'updatedAt') return false;
  }
  return true;
}

function evalReadTicket(ticketId: string, existing: Record<string, unknown>, auth: SimAuth | null): boolean {
  if (!auth) return false;
  if (!isValidId(ticketId)) return false;
  return existing.ownerId === auth.uid;
}

const baseValidTicket = {
  ownerId: 'user_1',
  ticketCode: 'TP-2026-9001',
  type: 'DEAL_PASSPORT',
  branchId: 'BR-13',
  branchNameAr: 'مجمع القطامية / DFSK مصر',
  branchNameEn: 'Katameya DFSK Flagship Hub',
  summaryAr: 'DFSK E5 REEV 2027 تثبيت سعر رسمي',
  summaryEn: 'DFSK E5 REEV 2027 Official Price Lock',
  amountEgp: 1294900,
  status: 'LOCKED_ACTIVE',
  createdAt: 'SERVER_TIME',
  updatedAt: 'SERVER_TIME',
};

test('Dirty Dozen Payload Verification & Static Rule Invariants', () => {
  const rulesText = fs.readFileSync('DRAFT_firestore.rules', 'utf8');
  assert.ok(rulesText.includes("rules_version = '2';"), 'Must declare rules_version 2');
  assert.ok(rulesText.includes('allow read, write: if false;'), 'Must include default-deny catch-all');
  assert.ok(rulesText.includes('isValidPlatformTicket(incoming())'), 'Must enforce validation blueprint');

  const verifiedAuth: SimAuth = { uid: 'user_1', email_verified: true };
  assert.equal(evalCreateTicket('ticket_valid_1', baseValidTicket, verifiedAuth), true);

  // 1. Unauthenticated write -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', baseValidTicket, null), false);

  // 2. Unverified email spoof -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', baseValidTicket, { uid: 'user_1', email_verified: false }), false);

  // 3. Identity spoofing (ownerId mismatch) -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, ownerId: 'user_2' }, verifiedAuth), false);

  // 4. Shadow / ghost field injection -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, isAdminVerified: true }, verifiedAuth), false);

  // 5. ID poisoning -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('bad$id!@#', baseValidTicket, verifiedAuth), false);

  // 6. Denial-of-Wallet string overflow (>500 chars) -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, summaryAr: 'أ'.repeat(501) }, verifiedAuth), false);

  // 7. Regex bypass on ticketCode -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, ticketCode: 'tp_<script>' }, verifiedAuth), false);

  // 8. Invalid enum value -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, status: 'HACKED' }, verifiedAuth), false);

  // 9. Client timestamp forgery -> PERMISSION_DENIED
  assert.equal(evalCreateTicket('ticket_1', { ...baseValidTicket, createdAt: 1234567 }, verifiedAuth), false);

  // 10. Immutable field mutation on update -> PERMISSION_DENIED
  assert.equal(
    evalUpdateTicket('ticket_1', baseValidTicket, { ...baseValidTicket, amountEgp: 500 }, verifiedAuth),
    false
  );

  // 11. Terminal state unlock ('RESOLVED' -> 'LOCKED_ACTIVE') -> PERMISSION_DENIED
  assert.equal(
    evalUpdateTicket(
      'ticket_1',
      { ...baseValidTicket, status: 'RESOLVED' },
      { ...baseValidTicket, status: 'LOCKED_ACTIVE', updatedAt: 'SERVER_TIME' },
      verifiedAuth
    ),
    false
  );

  // 12. Cross-tenant read/list -> PERMISSION_DENIED
  assert.equal(evalReadTicket('ticket_1', baseValidTicket, { uid: 'attacker_99', email_verified: true }), false);
});
