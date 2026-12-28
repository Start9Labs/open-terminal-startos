# Updating the upstream version

Upstream is [open-webui/open-terminal](https://github.com/open-webui/open-terminal), consumed as the prebuilt image `ghcr.io/open-webui/open-terminal`. The package uses the full variant, whose tags carry no suffix.

## Determining the upstream version

The pin is `images['open-terminal'].source.dockerTag` in `startos/manifest/index.ts`, as `<version>@<index digest>`. The latest release:

```bash
gh release view -R open-webui/open-terminal --json tagName -q .tagName
```

Release tags start with `v`; image tags do not.

## Applying the bump

Read the digest of the multi-arch index, and check that it lists `linux/amd64` and `linux/arm64`:

```bash
docker buildx imagetools inspect ghcr.io/open-webui/open-terminal:<version>
```

Put the version and that digest in `dockerTag`.
