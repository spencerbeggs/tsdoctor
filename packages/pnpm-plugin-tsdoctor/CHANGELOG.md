# @tsdoctor/pnpm-plugin-tsdoctor

## 0.2.23

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.34 -> ^0.21.35 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.33 -> ^0.6.34 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.22

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.33 -> ^0.21.34 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.32 -> ^0.6.33 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.21

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.32 -> ^0.21.33 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.31 -> ^0.6.32 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.20

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.31 -> ^0.21.32 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.30 -> ^0.6.31 (peer ^0.6.0) [#524][#524]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#524]: https://github.com/spencerbeggs/tsdoctor/pull/524

## 0.2.19

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.30 -> ^0.21.31 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.29 -> ^0.6.30 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.18

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.29 -> ^0.21.30 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.28 -> ^0.6.29 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.17

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.28 -> ^0.21.29 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.27 -> ^0.6.28 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.16

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.27 -> ^0.21.28 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.26 -> ^0.6.27 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.15

### Features

- `twoslash` and `twoslash-vue` now accept TypeScript 7 as a peer, through `overrides` entries with `:peer`. A site whose own toolchain is on TypeScript 7 no longer gets an unmet-peer report for them. Silk's pnpm plugin used to carry these rules and has dropped them.

### Build System

- The plugin now builds on rolldown-pnpm-config 4.3.0, whose hook is bundled into the published pnpmfile. A setting the plugin manages now applies even where pnpm would otherwise hand the hook its own default for that key. A key the repository sets itself still wins.
- The plugin no longer sets `peerDependencyRules`, which pnpm 12 deprecates and pnpm 13 does not read. Its two `@napi-rs/wasm-runtime` rules for `@emnapi/core` and `@emnapi/runtime` are now `overrides` entries with `:peer`, which replace the declared peer range where the old rules only silenced the report.

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.26 -> ^0.21.27 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.25 -> ^0.6.26 (peer ^0.6.0) [#511][#511]

* `catalog:rspress` moves `@rspress/core` and `@rspress/plugin-sitemap` to `^2.2.0` (peer `^2.2.0`, raised from `^2.1.0` for `@rspress/core`), `@types/react` to `^19.3.4` and `@types/node` to `^26.6.12`.
* `catalog:vitepress` moves `@shikijs/vitepress-twoslash` to `^4.6.1` (peer `^4.6.1`) and `@types/node` to `^26.6.12`. [#511][#511]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#511]: https://github.com/spencerbeggs/tsdoctor/pull/511

## 0.2.14

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.25 -> ^0.21.26 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.24 -> ^0.6.25 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.13

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.24 -> ^0.21.25 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.23 -> ^0.6.24 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.12

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.23 -> ^0.21.24 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.22 -> ^0.6.23 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.11

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.22 -> ^0.21.23 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.21 -> ^0.6.22 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.10

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.21 -> ^0.21.22 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.20 -> ^0.6.21 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.9

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.20 -> ^0.21.21 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.19 -> ^0.6.20 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.8

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.19 -> ^0.21.20 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.18 -> ^0.6.19 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.7

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.18 -> ^0.21.19 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.17 -> ^0.6.18 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.6

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.17 -> ^0.21.18 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.16 -> ^0.6.17 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.5

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.16 -> ^0.21.17 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.15 -> ^0.6.16 (peer ^0.6.0)

### Thanks

Thanks to [@spencerbeggs\[bot\]](<[@spencerbeggs[bot]](https://github.com/spencerbeggs%5Bbot%5D)>) for their contributions!

## 0.2.4

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.15 -> ^0.21.16 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.14 -> ^0.6.15 (peer ^0.6.0)

## 0.2.3

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.14 -> ^0.21.15 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.13 -> ^0.6.14 (peer ^0.6.0)

## 0.2.2

### Maintenance

- Tweaks peer dependency allowed rules.

## 0.2.1

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.13 -> ^0.21.14 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.12 -> ^0.6.13 (peer ^0.6.0)

## 0.2.0

### Bug Fixes

- Adds react types

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.12 -> ^0.21.13 (peer ^0.21.0)

## 0.1.0

### Features

- First release of `@tsdoctor/pnpm-plugin-tsdoctor`, a pnpm config dependency serving two catalogs. `catalog:rspress` carries `rspress-plugin-api-extractor` with `@rspress/core`, `@rspress/plugin-sitemap`, `rspress-plugin-mermaid`, `react` and `react-dom`. `catalog:vitepress` carries `vitepress-plugin-api-extractor` with `vitepress`. Each has a `:peers` twin for `peerDependencies`. Install it with `pnpm add --config @tsdoctor/pnpm-plugin-tsdoctor`.

### Maintenance

#### Updates 1 catalog:rspress version

- `rspress-plugin-api-extractor` ^0.21.11 -> ^0.21.12 (peer ^0.21.0)

#### Updates 1 catalog:vitepress version

- `vitepress-plugin-api-extractor` ^0.6.11 -> ^0.6.12 (peer ^0.6.0)
