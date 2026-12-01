// Keep the supported runtime explicit for local development and hosting.
const major = Number(process.versions.node.split('.')[0]);
if (major < 20) {
  console.error(`olvexa.site requires Node.js 20 or newer; detected ${process.version}.
Install Node.js 20 from https://nodejs.org/ and reopen your terminal.
Then run: npm ci && npm run dev
See README.md for Windows instructions.`);
  process.exit(1);
}
