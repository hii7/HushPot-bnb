# HushPot

pnpm monorepo, Next.js, clean architecture.

```
apps/web                 UI, route handlers, composition root (wires adapters into use cases)
packages/domain          entities and business rules, depends on nothing
packages/application     use cases and ports, depends on domain
packages/infrastructure  adapters implementing ports, depends on application and domain
```

Dependencies point inward only. A package can import another layer only if it is listed in
its `package.json`, so an import in the wrong direction fails typecheck and build.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
```

## CI/CD

Husky runs lint and typecheck before each commit. GitHub Actions runs lint, typecheck and build on
every pull request and push to `main`, then deploys `main` to Vercel once these are set in the
repository settings (Vercel project Root Directory: `apps/web`):

- Variables: `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- Secret: `VERCEL_TOKEN`
