# Upstream Tailscale image (tailscaled + the `tailscale` CLI),
# plus socat for the per-serve localhost forwarders that Tailscale Serve requires.
FROM ghcr.io/tailscale/tailscale:v1.106.3

RUN apk add --no-cache socat
