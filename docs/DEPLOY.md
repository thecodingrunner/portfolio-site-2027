# Deploying finnmoffett.com

How the site goes live on the Hetzner VPS. Coolify builds and runs the container behind its own proxy (Traefik, listening on `127.0.0.1:8080`); the host Nginx terminates TLS and forwards to Traefik, which routes by `Host`, as for the other sites on the VPS. So a request passes Nginx → Traefik → container. The repo side (Dockerfile, standalone output, headers) is done and was checked with a local `docker build`/`docker run` on 2026-12-10. Everything below marked **check** depends on how the VPS is set up, so confirm it there.

## What the container is

- `frontend/Dockerfile`: three stages (deps → build → run) on `node:24-slim`, Next.js `output: "standalone"`. The run stage holds only `server.js`, its traced `node_modules`, `.next/static` and `public/` (278 MB image).
- It listens on **port 3000** as the unprivileged `node` user.
- **Health check:** `GET /en` must answer 200 (built into the image).
- **The build needs internet access**, to fetch the IBM Plex fonts from Google Fonts (for the pages and the share images). Coolify builds on the VPS, which has it.
- Pages are prerendered at build time. At runtime the server does three things: it serves files, runs the locale proxy and the contact Server Action, and optimises images (`/_next/image`, cached in `.next/cache`, which is lost when a new container starts; that's fine).

## 1. Coolify application

1. **New resource → Public/Private repository** → `thecodingrunner/portfolio-site-2027`, branch `main`.
2. **Build pack:** Dockerfile. **Base directory:** `/frontend`. **Dockerfile location:** `/Dockerfile`.
3. **Ports exposed:** `3000`, with no ports mapping: Traefik reaches the container over Docker's network.
4. **Health check:** enable it, path `/en`, port `3000`. Coolify then starts the new container next to the old one and only switches over when the new one is healthy. A deploy that fails its health check never replaces the running site.
5. **Environment variables.** Make all of these runtime variables only: untick "Build variable", because none are needed at build and the key must not end up in a build layer.

   | Variable | Value |
   |---|---|
   | `RESEND_API_KEY` | A Resend key with **send access only** |
   | `CONTACT_FROM_EMAIL` | e.g. `Portfolio <form@finnmoffett.com>` (on the verified domain) |
   | `CONTACT_TO_EMAIL` | your inbox |
   | `TRUSTED_PROXY_HOPS` | `2` if Traefik keeps Nginx's `X-Forwarded-For` (see §2) |

   Never set `CONTACT_EMAIL_TRANSPORT` in production; the e2e suite uses it to log instead of send.
6. **Domains:** `http://finnmoffett.com`, in the same format as Foreigners Traverse's app. `http://`, because TLS ends at Nginx: with `https://` Traefik would fetch its own certificate and redirect. Check it before DNS points here: `curl -sI -H "Host: finnmoffett.com" http://127.0.0.1:8080/` should answer `307` to `/en`.
7. Optional: turn on **auto-deploy on push to `main`**. CI runs on PRs, so `main` only gets merged, passing code.

## 2. Host Nginx

A file in `/etc/nginx/sites-available/`, symlinked into `sites-enabled/`, like the others. The certificates don't exist until certbot has run, so go in two passes:

1. Start with only the port-80 block below, with the site's `location /` in it in place of the redirect. Enable it (`sudo ln -s /etc/nginx/sites-available/finnmoffett.com /etc/nginx/sites-enabled/`), then `sudo nginx -t && sudo systemctl reload nginx`.
2. Once `dig +short finnmoffett.com @1.1.1.1` shows the VPS's address, run `sudo certbot --nginx -d finnmoffett.com -d www.finnmoffett.com`.
3. Replace the file with the final version below, then `nginx -t` and reload. Renewal still works: certbot renews by certificate name, not from this file.

```nginx
# http → https, and www → the bare domain
server {
    listen 80;
    listen [::]:80;
    server_name finnmoffett.com www.finnmoffett.com;
    return 301 https://finnmoffett.com$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name www.finnmoffett.com;
    ssl_certificate     /etc/letsencrypt/live/finnmoffett.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/finnmoffett.com/privkey.pem;
    return 301 https://finnmoffett.com$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name finnmoffett.com;
    ssl_certificate     /etc/letsencrypt/live/finnmoffett.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/finnmoffett.com/privkey.pem;

    # The contact form posts a few KB at most
    client_max_body_size 64k;

    location / {
        proxy_pass http://127.0.0.1:8080;   # Coolify's Traefik
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        # Appends the client's address; the rate limit reads it (TRUSTED_PROXY_HOPS)
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        # The app also sends X-Accel-Buffering: no, so streamed pages aren't held back
    }
}
```

- **Don't add caching headers in Nginx.** The app already sends the right ones (below), and an Nginx `expires` would override them.
- `/` → `/en` or `/ja` is done by the app's proxy (`Accept-Language`, then the `NEXT_LOCALE` cookie), not by Nginx.
- **No `Upgrade`/`Connection "upgrade"` headers**, unlike Foreigners Traverse's block: the site has no WebSockets, and forcing `Connection: upgrade` on every request stops connections being reused.
- **Check `TRUSTED_PROXY_HOPS`.** It depends on whether Traefik keeps the `X-Forwarded-For` that Nginx sends. In Coolify, **Servers → the server → Proxy**, look in Traefik's configuration for `forwardedHeaders`. With `forwardedHeaders.insecure=true` or a `trustedIPs` list covering Nginx, Traefik appends to the header: set `2`. With neither, Traefik replaces it with Nginx's own address, so every visitor would share one rate-limit bucket: add a `trustedIPs` entry for the Docker gateway first (it also gives the other apps real client addresses). Too low a count and everyone shares a bucket; too high and a visitor can forge their address.

## 3. Caching headers (verified on the local container)

| Path | `Cache-Control` | Why |
|---|---|---|
| `/_next/static/…` (JS, CSS, fonts) | `public, max-age=31536000, immutable` | Hashed file names: a new build means new URLs |
| `/_next/image?…` (screenshots) | `public, max-age=14400, must-revalidate` | Next's 4-hour default for optimised images |
| Pages (`/en`, `/ja`, project pages) | `s-maxage=31536000` | Prerendered; no `max-age`, so browsers revalidate, and a deploy shows up at once |
| `/…/og.png`, `/sitemap.xml`, `/robots.txt` | `public, max-age=0, must-revalidate` | Revalidated with an ETag |
| Unknown URLs (404) | `private, no-cache, no-store` | Never cached |

Check on the live site:

```sh
curl -sI https://finnmoffett.com/ | grep -i -E "^(HTTP|location)"          # 307 → /en
curl -sI -H "Accept-Language: ja" https://finnmoffett.com/ | grep -i location   # → /ja
curl -sI https://www.finnmoffett.com/ | grep -i location                   # 301 → https://finnmoffett.com/
curl -sI http://finnmoffett.com/ | grep -i location                        # 301 → https://
curl -sI https://finnmoffett.com/en https://finnmoffett.com/ja | grep -i -E "^(HTTP|cache-control)"
```

## 4. Before going live

- `npm run check:placeholders -- --strict` must pass: no `[PLACEHOLDER]` left, including the `[JA: …]` project copy.
- The CV PDFs exist at `frontend/public/cv/finn-moffett-cv-{en,ja}.pdf` (the site links to both; they 404 until then).
- Analytics: none at launch (brief §8).

## 5. Failure drills (Phase 8's `/explore`)

| Case | What to do | What should happen |
|---|---|---|
| **Container restart** | Coolify → Restart (or `docker restart <container>`) | Back in about 2 s. The rate limiter's memory resets (expected) |
| **Email provider down** | Temporarily set `RESEND_API_KEY` to a wrong value and redeploy, then send the form | The form says "Your message couldn't be sent. Please try again in a moment." (in Japanese on `/ja`) and keeps what was typed; the log shows `[contact] Resend answered 401`. Put the key back |
| **Bad deploy** | Push a commit that breaks the health check (e.g. on a test branch deployed to a second Coolify app) | Coolify keeps the old container; the site never goes down |
| **Rollback** | Application → **Rollback** tab → pick the previous image → Rollback. Time it | The previous build is live again in under five minutes. Coolify keeps a few recent images ("Docker images to keep" in the app's settings) |

Rolling back means redeploying an earlier image, which is why the image must not depend on anything outside it. Its settings come from Coolify's environment, and it has no database or volumes.
