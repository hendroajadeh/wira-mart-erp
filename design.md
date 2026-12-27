# Wira Mart ERP --- Design System & UI/UX Specification

## 1. Project Overview

**Product:** Wira Mart ERP\
**Type:** Web-based retail ERP and Point of Sale (POS)\
**Primary users:** Admin, cashier, and store operators\
**Design direction:** Modern Retail ERP, clean, compact, professional,
and easy to operate.

The redesign should follow the supplied cashier-interface reference: a
persistent left sidebar, a slim top bar, a central product/catalog area,
and a dedicated invoice panel on the right. Adapt the visual language to
Wira Mart using an emerald-green palette.

## 2. Core Design Principles

-   Prioritize speed and clarity for daily cashier operations.
-   Keep important actions visible and easy to reach.
-   Use consistent spacing, typography, borders, and component states.
-   Avoid decorative elements that reduce usable workspace.
-   Design for desktop first, then adapt cleanly to tablet and mobile.
-   Use real application data; never replace working data with invented
    demo values.

## 3. Color Palette

  -----------------------------------------------------------------------
  Token                   Color                   Usage
  ----------------------- ----------------------- -----------------------
  Primary                 `#12804A`               Main actions, active
                                                  navigation, key
                                                  highlights

  Primary Hover           `#0D693C`               Hover and pressed
                                                  states

  Primary Soft            `#E8F5EE`               Soft backgrounds,
                                                  selected states

  Primary Dark            `#075B35`               Strong emphasis and
                                                  headings when needed

  Page Background         `#F4F7F5`               Main application
                                                  background

  Surface                 `#FFFFFF`               Cards, panels, sidebar,
                                                  topbar

  Text Primary            `#17211B`               Main text

  Text Secondary          `#66736B`               Supporting text and
                                                  metadata

  Border                  `#E3EAE5`               Dividers, inputs, card
                                                  borders

  Success                 `#16834B`               Successful status

  Warning                 `#D99019`               Low-stock and warning
                                                  status

  Danger                  `#D64545`               Errors, destructive
                                                  actions

  Info                    `#3478C8`               Informational status
  -----------------------------------------------------------------------

Use solid colors. Do not use gradients as a dominant visual treatment.

## 4. Typography

-   Preferred font: **Plus Jakarta Sans**.
-   Fallback: `Inter`, then system sans-serif.
-   Page title: 22--26 px, semibold or bold.
-   Section title: 16--18 px, semibold.
-   Body text: 13--14 px.
-   Supporting labels: 11--12 px.
-   Prices and totals should be visually prominent and easy to scan.

## 5. Application Layout

### 5.1 Sidebar

Use a fixed or sticky white sidebar on desktop, approximately 200--220
px wide.

Top: - Wira Mart logo/wordmark. - Small ERP label.

Navigation: - Dashboard - Penjualan / Kasir - Produk - Pembelian -
Persediaan & Gudang - Pelanggan & Supplier - Kas & Bank - Laporan
Keuangan - Jurnal Akuntansi - Pengaturan

Bottom: - Logout action.

Active navigation: - Solid emerald-green background. - White icon and
text. - Rounded corners. - Clear hover and focus states.

Use a consistent outline icon set such as Lucide. Do not use emoji as
interface icons.

### 5.2 Topbar

Include: - Sidebar collapse/menu control. - Global search only if
supported by the application. - Online/system status only when backed by
actual application state. - Current date. - Current user/profile menu.

Keep the topbar compact, white, and separated from content with a subtle
border.

### 5.3 Main Content

-   Use a light neutral page background.
-   Maintain consistent horizontal and vertical spacing.
-   Use cards with white surfaces, thin borders, and subtle shadows.
-   Keep page headings and primary actions aligned consistently.

## 6. POS / Penjualan-Kasir Screen

This is the primary reference screen and should receive the most careful
implementation.

### Desktop Composition

-   Left: global application sidebar.
-   Center: category filters and product catalog.
-   Right: invoice/cart panel, approximately 330--360 px wide.
-   The invoice panel should remain visible while the product catalog
    scrolls when screen space allows.

### POS Header

-   Page title: **Penjualan / Kasir**
-   Supporting text: "Transaksi penjualan dengan cepat dan mudah"
-   Optional print receipt action, only if supported.

### Category Filters

Display compact filter chips, such as: - Semua Menu - Makanan -
Minuman - Snack - Lainnya

Category options must come from actual product categories where
possible. Do not hardcode categories that do not exist in the data.

### Product Catalog

Use a responsive grid of product cards. Each card should contain: -
Product image when available. - Product name. - Short description when
available. - Selling price in Indonesian Rupiah. - Stock indicator when
available. - Quantity/add control.

Card behavior: - Clicking the add control adds the product to the
current cart. - Quantity controls update the cart consistently. -
Prevent invalid quantities and respect stock validation from the
backend. - Show a clear unavailable/out-of-stock state when appropriate.

### Invoice Panel

The right panel should contain: - Invoice title and clear-cart action. -
List of selected products. - Product name, quantity, and line total. -
Remove-item action. - Subtotal. - Discount only if supported. - Tax only
if supported. - Grand total. - Payment method selection based on
supported backend options. - Payment amount and change calculation when
applicable. - Primary action: **Bayar Sekarang**.

The payment action must call the existing transaction flow. Do not
simulate successful payment in the frontend.

## 7. Other ERP Screens

Apply the same design system to all existing modules.

### Dashboard

-   Sales summary.
-   Purchase summary.
-   Low-stock summary.
-   Inventory value.
-   Sales chart if real historical data is available.
-   Recent transactions.
-   Quick actions.

### Products

-   Search and category filters.
-   Product table.
-   SKU, name, category, purchase price, selling price, and stock.
-   Add/edit forms according to existing backend capabilities.

### Purchases

-   Supplier selection.
-   Product selection and quantities.
-   Purchase totals.
-   Purchase history.

### Inventory & Warehouse

-   Current stock.
-   Low-stock list.
-   Stock movement history.
-   Inventory adjustment only if supported by backend.

### Customers & Suppliers

-   Separate tabs or clear sections.
-   Contact information.
-   Search and add/edit actions supported by existing APIs.

### Cash & Bank

-   Cash-in and cash-out records.
-   Category, amount, date, and description.
-   Summary and transaction history.

### Financial Reports

-   Date filters.
-   Sales, purchases, cost, and profit figures supported by actual
    calculations.
-   Clear report tables and export actions only where implemented.

### Accounting Journal

-   Journal entries.
-   Account references.
-   Debit and credit columns.
-   Balanced totals where supported by the accounting logic.

## 8. Components & Interaction States

Create reusable components for: - Buttons: primary, secondary, outline,
danger, icon-only. - Inputs, selects, search fields, and textareas. -
Product cards. - Data tables. - Summary cards. - Tabs and filter
chips. - Status badges. - Modal dialogs. - Toast notifications. -
Confirmation dialogs. - Empty states. - Loading states. - Error states.

Every interactive element must have: - Default state. - Hover state. -
Focus state. - Disabled state when relevant. - Loading state for
asynchronous actions when relevant.

Use clear confirmation for destructive actions. Show actionable error
messages instead of silently failing.

## 9. Responsive Behavior

### Desktop

-   Full sidebar.
-   Product catalog and invoice panel side by side.
-   Tables use available width.

### Tablet

-   Collapsible sidebar.
-   Reduce product grid columns.
-   Invoice panel may become a drawer or separate panel.

### Mobile

-   Sidebar becomes a navigation drawer.
-   Product cards use one or two columns depending on width.
-   Cart/invoice becomes a dedicated drawer or screen.
-   Forms become single-column.
-   Tables may scroll horizontally or use compact row cards.
-   Keep primary actions accessible without covering content.

## 10. Accessibility & Usability

-   Maintain readable contrast.
-   Use visible keyboard focus indicators.
-   Provide labels for form controls.
-   Do not rely on color alone to communicate status.
-   Use sensible button labels.
-   Keep touch targets comfortable on mobile.
-   Ensure dialogs can be closed and navigated accessibly.

## 11. Technical Constraints

The existing project uses a vanilla HTML/CSS/JavaScript frontend with a
Node.js and Express backend and SQLite database.

Mandatory constraints: 1. Preserve the existing backend and API
contracts. 2. Preserve the existing database schema and stored data. 3.
Preserve login, session, and authorization behavior. 4. Inspect existing
source code before changing the frontend. 5. Reuse existing endpoints
and transaction logic. 6. Do not invent API routes or database fields.
7. Do not replace real application data with static mock data. 8. Do not
migrate frameworks unless explicitly requested. 9. Do not remove
existing features during visual redesign. 10. If a requested visual
feature is unsupported by the backend, keep it out of the UI or clearly
identify it as requiring backend work.

## 12. Acceptance Checklist

-   [ ] Existing application starts successfully.
-   [ ] Login and logout still work.
-   [ ] All existing navigation routes still work.
-   [ ] Dashboard uses actual backend data.
-   [ ] Product search and category filtering work.
-   [ ] Cart quantity and removal work.
-   [ ] Checkout uses the existing transaction API.
-   [ ] Stock changes follow existing backend logic.
-   [ ] Purchase workflow remains functional.
-   [ ] Customer and supplier modules remain functional.
-   [ ] Cash/bank and accounting modules remain functional.
-   [ ] Reports show actual calculated data.
-   [ ] No broken buttons or decorative-only controls.
-   [ ] Desktop, tablet, and mobile layouts are usable.
-   [ ] No console errors or failed API requests during core workflows.

## 13. Visual Quality Target

The final result should feel like a polished, production-oriented retail
ERP: - Similar structural clarity to the supplied POS reference. -
Emerald-green identity for Wira Mart. - White surfaces and a soft
gray-green workspace. - Compact but readable information density. -
Strong visual hierarchy for prices, totals, and primary actions. -
Consistent design across every module.

The reference image is a visual direction, not a source of business
data. Preserve Wira Mart's actual product names, prices, categories,
users, and transaction behavior from the existing application.
