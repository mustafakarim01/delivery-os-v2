---
source_id: npm-unpublish
source_url: "https://docs.npmjs.com/cli/v11/commands/npm-unpublish"
fetched_at: 2026-07-15T12:54:00Z
fetch_method: http
relevance: "npm registry removal and non-reuse constraints"
---

## Fetched public source

# npm-unpublish

`npm unpublish` removes a package version and tarball from the registry.
npm recommends deprecation instead when the intent is to move users to a
different version. An unpublished name/version can never be reused. Removing
an entire package prevents publishing new versions of that package for
24 hours. Authentication is required and force removes protections.

## Delivery OS interpretation

Do not describe unpublish as rollback or mutable replacement. Prefer
deprecation for upgrade guidance, require explicit authorization for removal,
and publish any correction under a new version.
