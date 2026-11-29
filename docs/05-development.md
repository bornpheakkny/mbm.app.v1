# App development

## Setup

```bash
git clone https://github.com/bornpheakkny/mbm.app.v1.git
cd mbm.app.v1
npm install
cp .env.example .env     # VITE_API_URL=http://localhost:4000/api
npm start                # http://localhost:5173
```

Run the API locally first (see the [API development guide](https://github.com/bornpheakkny/mbm.api.v1/blob/main/docs/07-development.md)), or point `VITE_API_URL` at a deployed API that lists `http://localhost:5173` in its `CORS_ORIGIN`.

## Scripts

| Script | Does |
|---|---|
| `npm start` / `npm run dev` | Vite dev server with hot reload |
| `npm run build` | Type check (`tsc -b`) + production build to `dist/` |
| `npm run preview` | Serve the built `dist/` |
| `npm run typecheck`, `npm run lint`, `npm run lint:fix` | Checks |

## Adding things

- **A component**: `src/component-config/component-service/<group>/<kebab-name>/ts/<Name>.tsx` + `css/<Name>.module.css`; classes named `pheakkornyMbm<Name><Part>`.
- **A page**: `src/page-config/<auth|user|root>-services/<feature>/<page>/{ts/main, ts/private, css/main}`, then a `<Route>` in `route-config/…/RouteAppConfig.tsx` (inside the right guard) and, if it needs a menu entry, `util-constant/navigation`.
- **An API call**: a method in the matching `api-request/<area>-request` service (or a new service re-exported from `ApiService.ts`) and its types in `Model.type.ts`.
- Global styles only for true primitives; everything else in the component's module. Use tokens (`var(--…)`) from `Tokens.css` so dark mode works.

Before pushing: `npm run lint && npm run build`. Work on `dev`; merging to `main` deploys to Vercel.
