# Security Specification — Database Quest (DFC20283)

## 1. Data Invariants
1. A student's `registrationNumber`, `email`, and 12-subtopic score breakdown in `/studentRecords/{userId}` are private assessment records. Only the owning student (`request.auth.uid == userId`) or the verified lecturer (`isAdmin()`) may read them.
2. The `/leaderboard/{userId}` collection strictly isolates public display fields (`nickname`, `totalPoints`, `subtopicsCompleted`, `updatedAt`) and never contains `registrationNumber`, `email`, or individual subtopic scores.
3. Every write must originate from an authenticated, email-verified user (`request.auth != null && request.auth.token.email_verified == true`), pass `isValidId(userId)`, match `request.auth.uid == userId` (or `isAdmin()`), pass strict schema validation (`hasAll` + `hasOnly`), and enforce bounded numeric ranges (`0..125` per subtopic, `0..1500` total, `0..12` completed) and `request.time` timestamps.
4. On atomic score updates, writing `/studentRecords/{userId}` and `/leaderboard/{userId}` together guarantees `totalPoints` matches across both documents (`getAfter` / `existsAfter`).

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated read of `/studentRecords/user1` -> `PERMISSION_DENIED`
2. Student B (`uid: user2`) attempting `get` on `/studentRecords/user1` (registration number leak) -> `PERMISSION_DENIED`
3. Student B (`uid: user2`) attempting `list` on `/studentRecords` -> `PERMISSION_DENIED`
4. Student A writing a shadow field `{ isAdmin: true }` to `/studentRecords/user1` -> `PERMISSION_DENIED`
5. Student A writing `totalPoints: 999999` (exceeding max course cap `1500`) -> `PERMISSION_DENIED`
6. Student A writing negative subtopic score `{ s1_1: -50 }` or over-cap `{ s2_1a: 150 }` -> `PERMISSION_DENIED`
7. Student A attempting to spoof `uid: "otherUser"` inside `/studentRecords/user1` -> `PERMISSION_DENIED`
8. Student A writing `registrationNumber: "invalid lowercase!!"` (fails `^[A-Z0-9\\-]+$`) -> `PERMISSION_DENIED`
9. Student A injecting `registrationNumber` into `/leaderboard/user1` (PII leak into leaderboard) -> `PERMISSION_DENIED`
10. Student A attempting to spoof `updatedAt` with a client string instead of `request.time` -> `PERMISSION_DENIED`
11. Unverified email user (`email_verified: false`) pretending to be `nurlianamusa@puo.mypolycc.edu.my` listing `/studentRecords` -> `PERMISSION_DENIED`
12. Student A attempting to create `/admins/user1` to escalate privileges -> `PERMISSION_DENIED`
