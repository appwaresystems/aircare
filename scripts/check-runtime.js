// Tailwind's current dependency tree requires synchronous ESM loading.
const major = Number(process.versions.node.split('.')[0]);
if (major < 24) {
  console.error(`AirCare requires Node.js 24 or newer; detected ${process.version}.
Install Node.js 24 LTS from https://nodejs.org/ and reopen your terminal.
Then run: npm ci && npm run dev
See README.md for Windows instructions.`);
  process.exit(1);
}
