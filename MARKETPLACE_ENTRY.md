# DSH plugin marketplace submission

Source of truth: `awesome-dsh-plugin`, contributed as a PR adding one file:
`data/plugins/JYXxXYXxX__dsh-workbuddy-bili-bridge.yml`

Copy the YAML below verbatim into that file (no comments — every line becomes data).

```yaml
url: https://github.com/JYXxXYXxX/dsh-workbuddy-bili-bridge
name: JYXxXYXxX/dsh-workbuddy-bili-bridge
category: model
description:
  en: 'Fork of dsh-connect-workbuddy that tunnels WorkBuddy chat requests through the local bili proxy so they are attributed to the current DeepSeek Harness session and qualify for context compression; keeps the original WorkBuddy sign-in and adds a separate workbuddy-bili provider that coexists with the original provider.'
  zh: 'dsh-connect-workbuddy 的分支，把 WorkBuddy 聊天请求经本地 bili 代理转发并归属到当前 DSH 会话，从而可用上下文压缩；沿用原有 WorkBuddy 登录态，并以独立的 workbuddy-bili provider 与原 provider 共存。'
icon: https://raw.githubusercontent.com/JYXxXYXxX/dsh-workbuddy-bili-bridge/main/icons/dsh-connect-workbuddy-128.png
```

Notes for the submitter:
- `category: model` matches the upstream WorkBuddy-connect entry (AidenOrz__dsh-workbuddy-connect.yml).
- Both descriptions end with a period and are single-line. The English one is quoted as a precaution (the catalog validator requires quoting when a description contains `: `); quoting a description with no colon is still valid YAML.
- `icon` is a GitHub-hosted PNG (128px), as required; SVG and third-party hosts are refused.
- No npm package is published. Marketplace listing does not depend on npm. If npm is published later, set `package.json` `repository` to this same repo (already done) and the download count links automatically.
- The repo must be at least 1 day old before the CI gate accepts the PR. Created 2026-12-02T08:57:51Z; submit on or after 2026-12-03T08:57:51Z.
- Optional: attach the prebuilt `dsh-workbuddy-bili-bridge-0.1.0.tgz` to a GitHub Release and add a `tarball:` line pinned to a tag (e.g. `https://github.com/JYXxXYXxX/dsh-workbuddy-bili-bridge/releases/download/v0.1.0/dsh-workbuddy-bili-bridge-0.1.0.tgz`) so storefronts offer a prebuilt install instead of build-from-source. Not required — the repo installs from source.
