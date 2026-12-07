# Anderson Cardoso's portfolio

Use Node.js 24 and npm. From this folder, run:

```sh
nvm use
npm ci
npm run dev
```

Open http://localhost:3000. To check changes, run `npm run lint`, `npm run typecheck`, and `npm run build`.

The homepage uses App Router and renders statically. Client components handle interactive navigation, the contact animation, and the Three.js canvas. The existing Pages API endpoint remains at `/api/hello`.

Tailwind CSS 4 handles layout and shared tokens. The existing base styles and custom visual effects live in `src/styles/globals.css` and `src/styles/effects.css`.

See the [migration journal](docs/migration/README.md) for the baseline, tradeoffs, checks, and review checkpoints.
