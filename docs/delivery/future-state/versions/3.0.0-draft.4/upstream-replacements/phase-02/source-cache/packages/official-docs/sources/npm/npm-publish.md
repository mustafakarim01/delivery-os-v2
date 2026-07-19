---
source_id: npm-publish
source_url: "https://docs.npmjs.com/cli/v11/commands/npm-publish"
fetched_at: 2026-07-15T12:54:00Z
fetch_method: http
relevance: "npm registry publication, immutable name/version, package contents, integrity, and dry-run"
---

## Fetched public source

# npm-publish

`npm publish <package-spec>` publishes a package to a registry. Publication
fails when the package name and version already exist. A published
name/version combination can never be reused, even after unpublish. npm sends
package integrity digests. `npm pack --dry-run` shows files that will be
included. Registry, access, tag, OTP, workspace, and provenance options affect
publication behavior.

## Delivery OS interpretation

Treat the package tarball digest and package name/version as immutable release
identity. Run package dry-run inspection before publication and record the
detected registry, access, tag, provenance, and authentication requirements.
