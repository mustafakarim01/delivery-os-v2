# Approval Files Adapter

Required fields:

- `root_path`

Optional fields:

- `client_signoff_required`

Evidence type:

- `approval_file`

Store repo-native approval YAML/JSON under `docs/delivery/approvals/` and register them with `delivery-os evidence add --type approval_file`. Gate-critical artifact roles that have JSON Schema contracts must use structured YAML/JSON; plain Markdown is only acceptable for non-schema-backed supporting approvals.
