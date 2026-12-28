<p align="center">
  <img src="icon.png" alt="Open Terminal Logo" width="21%">
</p>

# Open Terminal on StartOS

> Everything not listed in this document should behave the same as upstream
> Open Terminal. If a feature, setting, or behavior is not mentioned here,
> the upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[Open Terminal](https://github.com/open-webui/open-terminal) is an API that lets an AI chat run commands, edit files, browse the web and use a desktop on a Linux machine. This package runs it in multi-user mode, generates its API key, and publishes that key so Open WebUI on the same server can connect without the user copying anything.

- **Upstream repo:** <https://github.com/open-webui/open-terminal>
- **Wrapper repo:** <https://github.com/Start9Labs/open-terminal-startos>

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The full upstream image runs unmodified, pinned by digest. It is several gigabytes, because it carries the desktop, Chromium, LibreOffice, LaTeX and compilers the AI uses.

| Property      | Value                                            |
| ------------- | ------------------------------------------------ |
| Image         | Upstream's full variant, unmodified              |
| Architectures | x86_64, aarch64                                  |
| Entrypoint    | Upstream's, with its bundled `tini` run as PID 1 |

| Subcontainer        | Purpose                                                                                |
| ------------------- | -------------------------------------------------------------------------------------- |
| `open-terminal-sub` | The `server-home` oneshot, then the `primary` daemon and every command users run in it |

The server runs as the image's `user` account, which has passwordless `sudo` so it can create accounts. Commands that arrive through the API run as the requesting user's own account, which has none.

## Volume and Data Layout

Two volumes: one holds every workspace, the other only the API key.

| Volume   | Mount Point | Purpose                                                                                                       |
| -------- | ----------- | ------------------------------------------------------------------------------------------------------------- |
| `home`   | `/home`     | One directory per user, plus `/home/user`, the server's own home, where upstream keeps recent command logs    |
| `public` | — (host)    | `credentials.json`, mounted read-only by dependent services; never mounted into Open Terminal's own container |

**Only `/home` persists.** Everything else in the container, `/tmp` and system packages included, is reset whenever the service starts. The Linux accounts are reset too: upstream recreates one the next time its user connects and gives it the UID that owns its directory.

A user's directory is named after the first eight letters and digits of their Open WebUI user ID, with a `u` in front when that starts with a digit.

## File Models

One file, holding the API key.

| File               | Volume   | Format | Written by                     |
| ------------------ | -------- | ------ | ------------------------------ |
| `credentials.json` | `public` | JSON   | Init, and the `api-key` action |

`apiKey` is generated whenever it is missing. A hand edit survives, and changing the file restarts the service with the new value.

Open Terminal's own settings are delivered as environment variables, which it re-reads on every launch: `OPEN_TERMINAL_API_KEY` from the file above, and `OPEN_TERMINAL_MULTI_USER`, always `true`. The package writes no upstream configuration file.

## Dependencies

None. Open WebUI depends on this package, not the other way round.

## Network Access and Interfaces

One interface, serving Open Terminal's HTTP and WebSocket API.

| Interface | Id    | Type | Port | Protocol | Description                                     |
| --------- | ----- | ---- | ---- | -------- | ----------------------------------------------- |
| API       | `api` | api  | 8000 | HTTP     | The API Open WebUI and other clients connect to |

The port is bound on the `api-multi` MultiHost. Open Terminal checks the key itself, as a Bearer token. The health check, the feature list at `/api/config` and the API schema (`/docs`, `/openapi.json`) answer without one; opening the bare address returns 404, since there is no web page there.

**In multi-user mode a request that acts on a workspace must also carry an `X-User-Id` header.** Open WebUI sends it. A client that leaves it out gets a 400 naming the header. The key grants every workspace: Open Terminal believes whatever user the client names.

## Installation and First-Run Flow

Init generates the API key, and the service then starts with nothing to set up. A workspace is created the first time each user connects.

On every start, the `server-home` oneshot makes sure `/home/user` exists and belongs to the server. The volume hides the copy in the image, and the entrypoint exits without it.

## Actions

One action, for the API key.

### API Key

Shows the key, or replaces it.

- **When to run it:** to connect a client that isn't Open WebUI on this server, or to replace a key that leaked.
- **What it changes:** nothing unless **Generate a new key** is on; then `credentials.json`.
- **Cost:** none to show the key. Replacing it restarts Open Terminal, which ends running commands and open terminals. Open WebUI on this server restarts too, to pick up the new key.
- **Repeat safety:** showing the key is safe to repeat. Each replacement invalidates the previous key.
- **Outputs:** the current key.

## Tasks

None. The service is never held on a prompt.

## Health Checks

One check, on the only daemon.

| Check     | Displayed | Method                          | Grace |
| --------- | --------- | ------------------------------- | ----- |
| `primary` | "API"     | `GET /health` on the local port | 1 min |

A failure after the grace period means the server exited or stopped answering, and the service logs say why. A user filling memory or the disk affects everyone, since all workspaces share one container.

## Backups and Restore

Both volumes are copied, `sdk.Backups.ofVolumes('home', 'public')`, less two regenerable paths.

- **Included:** every workspace, including tools users installed under their home directory, and the API key.
- **Excluded:** each user's `~/.cache`, and upstream's logs of recent command output.
- **Restore:** nothing to redo. The key is unchanged, so clients stay connected, and each workspace keeps the UID its files were stored under.

## Limitations and Differences

1. **Multi-user mode is always on.** Upstream defaults to a single shared workspace.
2. **Workspaces are not a security boundary.** Upstream says so: users share one container, its processes, network and `/tmp`, and someone determined to reach root inside it will. The container is what separates them from the rest of the server.
3. **Commands can reach the network,** including the internet, the local network and the ports other services on this server open to each other. Upstream's egress filter is not exposed.
4. **Users have no `sudo`,** so `apt` and system-wide installs are unavailable to them. Tools installed in a home directory (`pip install --user`, `uv`, `npm` with a home prefix) work and persist.
5. **Docker is not available.** The image has the client, but there is no Docker daemon to connect to.
6. **No riscv64 build.** x86_64 and aarch64 only.

---

## Quick Reference for AI Consumers

```yaml
package_id: open-terminal
image: ghcr.io/open-webui/open-terminal
architectures:
  - x86_64
  - aarch64
subcontainers:
  - open-terminal-sub
volumes:
  home: /home
  public: host side (credentials.json)
file_models:
  - credentials.json
startos_managed_env_vars:
  - OPEN_TERMINAL_API_KEY
  - OPEN_TERMINAL_MULTI_USER
dependencies: none
interfaces:
  api: { type: api, port: 8000 }
actions:
  - api-key
tasks: none
health_checks:
  - primary # displayed "API"; GET /health
```
