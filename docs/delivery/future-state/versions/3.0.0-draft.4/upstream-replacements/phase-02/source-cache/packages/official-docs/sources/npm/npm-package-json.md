---
source_id: npm-package-json
source_url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-json"
fetched_at: 2026-07-15T12:54:00Z
fetch_method: http
relevance: "npm package metadata, version, files, and distribution boundaries"
---

## Fetched public source

# package.json

The npm CLI v11 package.json reference defines package metadata. The `version`
field must be parseable by node-semver. The `files` field is an array of
patterns describing entries included when the package is installed as a
dependency. Some files, including `package.json`, README, and LICENSE, are
always included; some files are always ignored.

## Delivery OS interpretation

Use package.json as the direct authority for npm package version and declared
package content. Verify actual publication contents with `npm pack --dry-run`;
do not substitute a generic lifecycle source for npm package semantics.
