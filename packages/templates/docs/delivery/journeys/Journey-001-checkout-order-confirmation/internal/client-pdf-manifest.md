# Client PDF Source Manifest

> Audience: internal (AI/machine)

Place the exported client PDF at:

`docs/delivery/journeys/Journey-001-checkout-order-confirmation/review/client-brief.pdf`

Register it with:

```bash
delivery-os journey artifact add --journey Journey-001 --type journey_pdf --path docs/delivery/journeys/Journey-001-checkout-order-confirmation/review/client-brief.pdf --binary-source-manifest-path docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/client-pdf-source.yaml
```
