# Security Specification for Jyoti Garments Firestore Database

## 1. Data Invariants

1.  **Product Preservation**: No anonymous or base customer can modify products. Only authorized users in the `admins` collection can create, update, or delete products.
2.  **Order Ownership**: A customer can only read or list their own orders (`order.userId == request.auth.uid`). Admins can read and list all orders to fulfill them.
3.  **User Profile Integrity**: A user can only write to their own profile under `/users/{userId}`. No user can set their own role to `admin`.
4.  **Admin Protection**: The `admins` collection itself is strictly read-only for current admins and cannot be touched by anyone else from client libraries.
5.  **Reviews Validation**: Reviews must have moderate length ratings (between 1 and 5), and can only be set or edited by their original creators or admins.
6.  **Temporal Integrity**: Timestamp values like `createdAt` must match `request.time` exactly on document creation.
7.  **Order Immutability**: Once an order status is marked as `completed`, `cancelled`, or `delivered`, its status cannot be shifted by customers.

## 2. The "Dirty Dozen" Malicious Payloads

Here are 12 specific payloads attempting to violate database security, which MUST be rejected:

1.  **Identity Spoofing**: A customer tries to create an order setting `userId` to another customer's ID.
2.  **Privilege Escalation**: A user registers their profile inside `/users/{userId}` setting `"role": "admin"`.
3.  **Untrusted Price Override**: A client tries to create a product document with a custom price of `1.00 INR` for a luxury saree.
4.  **Spam Reviews**: An unauthenticated user inserts an approved review in `/reviews/{reviewId}`.
5.  **Phantom Inventory Modification**: A client tries to directly decrement a product's stock without placing an order.
6.  **Unverified User Profile Update**: A user with `email_verified == false` tries to update PII contact information.
7.  **Terminal State Shortcut**: A customer tries to update an existing order's status straight to `delivered` or `processing` without admin interaction.
8.  **Coupon Spoofing**: A customer creates a coupon with `discountValue: 99999` directly in `/coupons/{couponId}`.
9.  **Relational Orphan Order**: Creating an order referring to items with mock product IDs that do not exist in the `/products` database.
10. **Denial of Wallet (ID Poisoning)**: Creating a review with a 20KB random string as the document ID.
11. **Immortal Field Override**: Updating a profile or order while overwriting `createdAt` with an arbitrary old date.
12. **Blanket Query Scraping**: Sending an unconstrained query to fetch all client profiles in `/users` without filtering by `request.auth.uid`.

## 3. Test Runner Design

While we execute locally via the development preview and client-side validations, standard tests are represented as:

```ts
// firestore.rules.test.ts
import { assertFails, assertSucceeds } from '@firebase/rules-unit-testing';

// All Dirty Dozen payloads must fail as asserts assertFails(...)
```
