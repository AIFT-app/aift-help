// Figure for the invoices article's "Other details printed on the invoice"
// subsection: the Overview tab's References and other details card
// (./card.tsx).
//
// The aift-web files this figure copies, one `mirrors:` line each (also in
// the file that copies them). aift-web scripts/help-impact.mjs reads them to
// flag this figure when one changes, and aift-ops help-drift-guards.test.ts
// reads them here; keep them current when the figure is redrawn
// (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/ReferenceNumbersCard.tsx
// mirrors: src/lib/invoice-extra-data.ts

export { ExtraDataCardFigure } from './card'
