# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`open-webui-startos` imports `apiHostId` and `apiPort` from `startos/utils.ts`, and reads `credentials.json` on the `public` volume.** Renaming either, or the `primary` daemon it names as a health check, breaks that package.
