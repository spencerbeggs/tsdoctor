---
"@tsdoctor/pnpm-plugin-tsdoctor": patch
---

## Build System

* The plugin now builds on rolldown-pnpm-config 4.3.0, whose hook is bundled into the published pnpmfile. A setting the plugin manages now applies even where pnpm would otherwise hand the hook its own default for that key. A key the repository sets itself still wins.
* The plugin no longer sets `peerDependencyRules`, which pnpm 12 deprecates and pnpm 13 does not read. Its two `@napi-rs/wasm-runtime` rules for `@emnapi/core` and `@emnapi/runtime` are now `overrides` entries with `:peer`, which replace the declared peer range where the old rules only silenced the report.

## Features

* `twoslash` and `twoslash-vue` now accept TypeScript 7 as a peer, through `overrides` entries with `:peer`. A site whose own toolchain is on TypeScript 7 no longer gets an unmet-peer report for them. Silk's pnpm plugin used to carry these rules and has dropped them.

## Maintenance

* `catalog:rspress` moves `@rspress/core` and `@rspress/plugin-sitemap` to `^2.2.0` (peer `^2.2.0`, raised from `^2.1.0` for `@rspress/core`), `@types/react` to `^19.3.4` and `@types/node` to `^26.6.12`.
* `catalog:vitepress` moves `@shikijs/vitepress-twoslash` to `^4.6.1` (peer `^4.6.1`) and `@types/node` to `^26.6.12`.
