// SmartChoice4U — affiliate content site
// Flat structure: every asset lives in repo root, routed explicitly.

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3020;

// --- Affiliate links (set these in Render → Environment) -------------------
// Never hardcode. Each falls back to the vendor homepage so the site never
// ships a dead link while an application is still pending.
const LINKS = {
  semrush: process.env.AFF_SEMRUSH || 'https://www.semrush.com',
  hubspot: process.env.AFF_HUBSPOT || 'https://www.hubspot.com',
  nordvpn: process.env.AFF_NORDVPN || 'https://nordvpn.com',
  hostinger: process.env.AFF_HOSTINGER || 'https://www.hostinger.com',
  liquidweb: process.env.AFF_LIQUIDWEB || 'https://www.liquidweb.com'
};

app.get('/api/links', (_req, res) => res.json(LINKS));

// --- Explicit routes (flat structure — no public/ dir) ---------------------
const page = (file) => (_req, res) => res.sendFile(path.join(__dirname, file));

app.get('/', page('index.html'));
app.get('/index.html', page('index.html'));
app.get('/disclosure', page('disclosure.html'));
app.get('/disclosure.html', page('disclosure.html'));

// Static assets in root (css, js, images) — no directory listing.
app.use(express.static(__dirname, { index: false, dotfiles: 'deny' }));

app.use((_req, res) => res.status(404).send('Not found'));

app.listen(PORT, () => console.log(`SmartChoice4U running on :${PORT}`));
