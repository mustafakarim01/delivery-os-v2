# Browser Evidence Adapter

Required fields:

- `capture_root`

Optional fields:

- `desktop_required`
- `mobile_required`

Evidence types:

- `screenshot`
- `browser_snapshot`
- `recording`

Register files with:

```bash
delivery-os evidence add --path docs/delivery/evidence/example.png --type screenshot --phase 07_prototype_visual_ux_review --viewport desktop --artifact-role prototype_visual_review
```
