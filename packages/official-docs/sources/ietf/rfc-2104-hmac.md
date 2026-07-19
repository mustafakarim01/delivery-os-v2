---
source_url: "https://www.rfc-editor.org/rfc/rfc2104.html"
fetched_at: 2026-07-15T20:20:00.000Z
fetch_method: curated_public_scope
relevance: "HMAC keyed message authentication"
---

# RFC 2104 HMAC (public scope)

Official text: https://www.rfc-editor.org/rfc/rfc2104.html

HMAC provides keyed integrity when parties share a secret. Keys should be random and at least as long as the hash output. HMAC is not non-repudiation: every holder of the shared key can mint valid tags.

Delivery OS may attach HMAC receipts only when a separately protected key boundary exists; otherwise records are labeled correlation evidence, not cryptographic identity.
