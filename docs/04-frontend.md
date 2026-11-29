# Front-end guide

React 19 + Vite 7 + TypeScript, React Router 7, Axios, Recharts, lucide-react icons, CSS Modules. No UI framework: every component is in this repo.

## Folder structure

`src/` starts directly at one `*-config` folder per concern. Folders are `kebab-case`, files `PascalCase` (hooks `useX`). Each concern has a path alias (set in `tsconfig.app.json` and `vite.config.ts`).

| Folder | Alias | Contains |
|---|---|---|
| `index.tsx`, `index.css`, `App.tsx` | – | Entry, global style imports, providers + router |
| `api-config/api-service/` | `@api` | `api-configuration/api-client` (Axios instance) and `api-request/<area>-request/ts/<Area>Service.ts`; `ApiService.ts` re-exports all services |
| `asset-config/asset-services/asset-inventory/` | `@asset` | `image/logo.svg` |
| `component-config/component-service/` | `@component` | `<group>/<name>/{css,ts}` – groups: button, card, confirmation, fallback, header, info, input, modals |
| `context-config/context-services/context-provider/` | `@context` | `auth-`, `confirm-`, `month-`, `theme-provider` |
| `layout-config/layout-services/` | `@layout` | `left-sidebar`, `header`, `outlet` (app shell + auth layout), `footer` (bottom nav) |
| `page-config/` | `@page` | `auth-services/authentication/<page>`, `user-services/<feature>/<page>`, `root-services/user/<page>` |
| `route-config/route-services/` | `@route` | `route-configuration` (all routes), `route-protect` (guards) |
| `style-config/style-service/` | – | `global-token` (design tokens, light/dark), `global-base`, `global-primitive` (buttons, forms, cards, tables, pills) |
| `type-config/type-service/type/` | `@type` | `type-model/ts/Model.type.ts` (shared types), `type-global/vite-env.d.ts` |
| `util-config/util-service/` | `@util` | `util-constant` (config, currencies, colours, navigation, theme), `util-consumption` (`cx`, `variant`, formatting, category colours), `util-hook` (`useAsync`, `useDebouncedValue`, `usePreferences`, `useServerConfig`) |

A page or bigger component splits into `ts/main` (the page itself), `ts/private` (parts only it uses) and `css/main`. Example: `page-config/user-services/category/category-directory/{css/main/CategoriesPage.module.css, ts/main/CategoriesPage.tsx, ts/private/AddCategory.tsx, …}`.

Import with aliases, never long relative paths: `import { Select } from '@component/input/select-field/ts/Select';`

## Class naming (`pheakkornyMbm…`)

Every CSS class is `pheakkornyMbm` + component (file) name + part, in camelCase, so a class seen in DevTools leads straight to its file.

| Kind | Example | Defined in |
|---|---|---|
| Global primitive | `pheakkornyMbmBtn`, `pheakkornyMbmBtnPrimary`, `pheakkornyMbmCard`, `pheakkornyMbmPillSuccess` | `style-config/…/global-primitive/css/Primitives.css` |
| Component module | `pheakkornyMbmSelectTrigger`, `pheakkornyMbmModalFoot` | `component-config/…/select-field/css/Select.module.css` |
| Page module | `pheakkornyMbmBudgetPageSaveBar` | `page-config/…/budget-plan/css/main/BudgetPage.module.css` |

- CSS Modules keep names exactly as written (`generateScopedName: '[local]'`), so names must be unique – the prefix guarantees it.
- In TSX: `styles.pheakkornyMbmSelectTrigger`; global classes as plain strings; combine with `cx(...)`; pick a class from a prop with `variant(styles, 'pheakkornyMbmAlert', tone)` (`'error'` → `pheakkornyMbmAlertError`).
- Write the full name even inside conditions: ``className={`pheakkornyMbmPill ${ok ? 'pheakkornyMbmPillSuccess' : 'pheakkornyMbmPillWarning'}`}``.

## Theming

Colours are CSS custom properties in `Tokens.css`, redefined for `:root[data-theme='dark']`. `ThemeContext` stores Light / Dark / System in `localStorage` (`mbm_theme`) and sets `data-theme` on `<html>`. Chart colours come from `util-constant/theme`. Category colours (preset name or custom hex) go through `colorOf()` for background, text and solid variants.

## Routes and guards

| Path | Page | Guard |
|---|---|---|
| `/login`, `/register`, `/forgot-username`, `/forgot-password` | Auth pages | Guest only (signed-in users go to the app) |
| `/verify-email`, `/reset-password` | Confirm an email link; set a new password | Anyone |
| `/` | Dashboard | Signed in |
| `/income`, `/expenses` | Transactions (by type) | Signed in |
| `/budget` | Budget plan | Signed in |
| `/categories` | Categories | Signed in |
| `/account` | My account | Signed in |
| `/admin/users` | User accounts | Admin |

New users land on `/budget` after sign-up. The sidebar (≥ 1024 px), slide-in drawer (smaller) and bottom tab bar (phones) come from `util-constant/navigation`.

## State and data

- `AuthContext`: current user and token (`localStorage` key `mbm_token`), `login`, `register`, `completeVerification`, `completeMfa`, `logout`, `refreshUser`.
- `MonthContext`: the selected month shared by Dashboard, Budget, Income and Expenses.
- `ConfirmContext`: `useConfirm()` promise-based confirmation dialog.
- `useServerConfig()`: reads `GET /api/config` once per page load (e.g. hide phone options without SMS).
- The Axios client adds the bearer token and, on a 401 (except login), clears the session and returns to `/login`.

## Components worth knowing

| Component | Use |
|---|---|
| `Select` | Styled dropdown replacing native `<select>`: colour dots, icons, keyboard support, bottom sheet on phones |
| `Modal`, `ModalFooter`, `ConfirmDialog` | Dialogs (bottom sheets on phones) |
| `MonthPicker`, `SegmentedControl` | Month navigation; pill-style toggle |
| `CategoryBadge`, `UsageBar`, `StatCard`, `Avatar` | Data display following the user's appearance preferences |
| `VerifyContactStep` | The 6-digit code step used by sign-up and first login |
| `TwoStepSettings`, `RecoveryCodes` | Two-step setup and backup codes |
| `EmptyState`, `Alert`, `PageHeader`, `ActionMenu`, `ThemeToggle` | Page building blocks |
