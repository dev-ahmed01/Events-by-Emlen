# Attaching to the existing VPS ingress

Events by Emlen must NOT create a second reverse proxy on ports 80/443. Instead,
add a route to whatever ingress already runs on the Hostinger VPS. First inspect:

```bash
docker ps --format '{{.Names}}\t{{.Image}}\t{{.Ports}}'   # find the running proxy
ss -tlnp | grep -E ':(80|443)'                            # confirm who owns 80/443
```

The app container publishes only `127.0.0.1:3080 -> 3000`. Point the ingress at it.

## If the ingress is Nginx / Nginx Proxy Manager
Proxy host: `eventsbyemlen.com` and `www.eventsbyemlen.com` -> `http://127.0.0.1:3080`.
Enable SSL (Let's Encrypt), force HTTPS, and set `www` -> apex redirect (choose apex canonical).

## If the ingress is Caddy
Add to the existing Caddyfile (do not replace it):

```
eventsbyemlen.com {
    redir https://eventsbyemlen.com{uri} permanent
    reverse_proxy 127.0.0.1:3080
}
www.eventsbyemlen.com {
    redir https://eventsbyemlen.com{uri} permanent
}
```

## If the ingress is Traefik
Add labels to the `app` service (or a dynamic file). Use the EXISTING entrypoints/certresolver
names found via `docker inspect` on the Traefik container — do not assume `websecure`/`myresolver`.

After editing, VALIDATE before reloading:
- Nginx: `nginx -t && nginx -s reload`
- Caddy: `caddy validate --config /path/Caddyfile && caddy reload`
- Traefik: config is hot-reloaded; watch logs for errors.

Verify neighbouring apps still resolve and keep valid certs afterwards.
