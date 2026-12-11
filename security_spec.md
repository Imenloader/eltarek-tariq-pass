# Security Specification — El Tarek Automotive Enterprise OS (`TARIQ PASS`)

## 1. Data Invariants
1. **Strict Identity Ownership (`ownerId`)**: Every document in `/tickets/{ticketId}` MUST have `ownerId == request.auth.uid`, and the authenticated user MUST have `request.auth.token.email_verified == true` for all write operations.
2. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) MUST validate `isValidId(ticketId)` (`ticketId is string && ticketId.size() <= 128 && ticketId.matches('^[a-zA-Z0-9_\\-]+$')`).
3. **Validation Blueprints & Shadow-Field Prevention**: All `create` and `update` operations MUST pass `isValidPlatformTicket(incoming())`, enforcing `.keys().hasAll(...)` and `.keys().hasOnly(...)` along with exact string length boundaries and regex patterns matching `firebase-blueprint.json`.
4. **PII Isolation & Query Enforcement**: No raw PII (phone numbers or emails) is stored in `/tickets/{ticketId}`, and both `get` and `list` rules explicitly require `existing().ownerId == request.auth.uid`.
5. **Action-Based Updates & Terminal State Locking**: Updates may ONLY modify `['status', 'updatedAt']`, are blocked once `existing().status == 'RESOLVED'`, preserve immutable fields (`ownerId`, `createdAt`), and enforce `incoming().updatedAt == request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Payload 1 (Unauthenticated Write)**: `auth = null` attempting to create a ticket.
2. **Payload 2 (Unverified Email Spoof)**: `auth.uid = 'user_1'`, `email_verified = false` attempting to create a ticket.
3. **Payload 3 (Identity Spoofing)**: `auth.uid = 'user_1'` creating a ticket with `ownerId: 'user_2'`.
4. **Payload 4 (Shadow / Ghost Field Injection)**: Adding `"isAdminVerified": true` to a valid ticket creation payload.
5. **Payload 5 (ID Poisoning)**: Document ID exceeding 128 characters or containing special characters (`ticket$123!`).
6. **Payload 6 (Denial-of-Wallet String Overflow)**: `summaryAr` exceeding 500 characters (`maxLength: 500`).
7. **Payload 7 (Regex Bypass on `ticketCode`)**: `ticketCode: "tp_script<svg>"` violating `^[A-Z0-9\-]+$`.
8. **Payload 8 (Invalid Enum Value)**: `status: "HACKED_STATE"` outside `['LOCKED_ACTIVE', 'ASSIGNED_SLA_15M', 'PDI_IN_PROGRESS', 'RESOLVED']`.
9. **Payload 9 (Client Timestamp Forgery)**: Setting `createdAt` or `updatedAt` to a past/future timestamp instead of `request.time`.
10. **Payload 10 (Immutable Field Mutation)**: Attempting to change `ownerId` or `amountEgp` during an `update`.
11. **Payload 11 (Terminal State Unlock)**: Attempting to update a ticket whose existing `status` is already `'RESOLVED'`.
12. **Payload 12 (Cross-Tenant Read/List Scraping)**: `auth.uid = 'attacker_1'` attempting `get` or `list` on tickets where `ownerId == 'victim_1'`.

## 3. Red Team Audit Matrix
- **Shadow Update Test**: PASS — `hasOnly` in `isValidPlatformTicket` and `affectedKeys().hasOnly(['status', 'updatedAt'])` reject any ghost fields.
- **Email Spoofing Test**: PASS — `isVerifiedUser()` enforces `request.auth.token.email_verified == true`.
- **PII Blanket Test**: PASS — No PII stored in collection; `get` restricted to `existing().ownerId == request.auth.uid`.
- **Query Trust Test**: PASS — `allow list` enforces `existing().ownerId == request.auth.uid` at the rule level.
- **Value Poisoning Test**: PASS — `allow update` begins with `isValidPlatformTicket(incoming())`.
