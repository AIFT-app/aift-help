// Figures for the custom-categories article: the value drawer's Suggested
// description and narrowing choice (./drawer.tsx) and the Lines & VAT tab
// with narrowed lines (./lines.tsx).
//
// The aift-web files these figures copy, one `mirrors:` line each (also in
// the file that copies them). aift-web scripts/help-impact.mjs reads them to
// flag these figures when one changes, and aift-ops help-drift-guards.test.ts
// reads them here; keep them current when a figure is redrawn
// (aift-ops/docs/help-drift-guards.md).
// mirrors: src/app/(app)/workspaces/[workspaceId]/master-data/custom-categories/[listId]/_components/ValueFormDrawer.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/master-data/custom-categories/[listId]/_components/ScopeChecklist.tsx
// mirrors: src/components/catalyst/edit-drawer.tsx
// mirrors: src/app/(app)/workspaces/[workspaceId]/invoices/[invoiceId]/(tabs)/_components/MergedLinesVatGrid.tsx
// mirrors: src/components/custom-categories/LineCustomCategories.tsx
// mirrors: src/components/custom-categories/CustomSourceBadge.tsx

export { ValueDescriptionFigure, ValueNarrowingFigure } from './drawer'
export { NarrowedLinesFigure } from './lines'
