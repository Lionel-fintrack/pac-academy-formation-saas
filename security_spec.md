# Security Specification — PROJECT ACHIEVEMENT CONSULTING ACADEMY

## Data Invariants
1. Default-deny catch-all closes every unmapped Firestore path.
2. Only the verified administrator (`request.auth.token.email_verified == true && request.auth.token.email == 'ujedyba@gmail.com'`) can read analytics, read/list/update/delete registrations (PII), or write `site_settings/main`.
3. Public visitors can only `get` `/site_settings/main` (non-PII display configuration).
4. Public visitors can only increment allowlisted `/analytics_counters/{counterId}` documents by strictly `+1` with `updatedAt == request.time`.
5. Public visitors can only increment `/analytics_daily/{YYYY-MM-DD}` `visits` or `clicks` by strictly `+1` (one field per update) with `updatedAt == request.time`.
6. Public visitors can create `/registrations/{id}` only with `status == 'nouveau'`, bounded strings, strict allowed keys, and server timestamps.

## Dirty Dozen Payloads (Expected: PERMISSION_DENIED)
1. Public `get` / `list` on `/registrations` (PII scraping).
2. Unverified email matching admin address accessing `/registrations` or `/site_settings/main` write.
3. Public `create` on `/registrations` with `status: 'paye'` (status spoofing).
4. Public `create` on `/registrations` with extra shadow field `isAdmin: true`.
5. Public `create` on `/registrations` with 10 KB `fullName` or junk document ID.
6. Public `create` on `/registrations` with forged client `createdAt` timestamp.
7. Public `update` on `/analytics_counters/visits` setting `count: 999999` or decrementing.
8. Public `create` on `/analytics_counters/arbitrary_spam_id` (non-allowlisted counter ID).
9. Public `get` / `list` on `/analytics_counters` or `/analytics_daily`.
10. Public `update` on `/site_settings/main` toggling `promoActive: false`.
11. Admin `update` on `/site_settings/main` injecting `javascript:alert(1)` in `whatsappGroupUrl`.
12. Public `update` on `/analytics_daily/2027-01-01` incrementing both `visits` and `clicks` by +50.
