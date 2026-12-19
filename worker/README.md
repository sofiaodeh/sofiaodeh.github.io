# Jaleo wall: setup (about 10 minutes, free)

1. Sign in at dash.cloudflare.com (the account you use for Yawm).
2. **Storage & Databases → KV → Create namespace**. Name it `jaleo-wall`.
3. **Workers & Pages → Create → Create Worker**. Name it `jaleo-wall`, click Deploy.
4. Click **Edit code**, replace everything with the contents of `jaleo-wall.js`, and click **Deploy**.
5. In the Worker, go to **Settings → Bindings → Add → KV namespace**.
   Variable name: `WALL`. Namespace: `jaleo-wall`. Save, then deploy again if asked.
6. Copy the Worker's address, e.g. `https://jaleo-wall.<your-subdomain>.workers.dev`
7. In `assets/wall-config.js`, set:
   `window.JALEO_WALL_URL = 'https://jaleo-wall.<your-subdomain>.workers.dev';`
8. Commit and push. The wall appears on the Palmas page and the piece starts adding cards.

Test: open `<worker address>/wall` in a browser. It should show `{"total":0,"cards":[]}`.
