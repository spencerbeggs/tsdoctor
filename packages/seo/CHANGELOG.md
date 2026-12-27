# @tsdoctor/seo

## 0.7.5

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | 0.23.0 | 0.23.1 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.7.4

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | 0.22.0 | 0.23.0 |
| @effected/package-json | peerDependency | updated | ^0.37.0 | ^0.38.0 |
| @effected/schema-org | peerDependency | updated | ^0.17.0 | ^0.18.0 |

[#526][#526]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#526]: https://github.com/spencerbeggs/tsdoctor/pull/526

## 0.7.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.36.0 | ^0.37.0 |

[#524][#524]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#524]: https://github.com/spencerbeggs/tsdoctor/pull/524

## 0.7.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.35.0 | ^0.36.0 |

[#519][#519]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#519]: https://github.com/spencerbeggs/tsdoctor/pull/519

## 0.7.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | 0.21.0 | 0.22.0 |
| @effected/package-json | peerDependency | updated | ^0.34.0 | ^0.35.0 |
| @effected/schema-org | peerDependency | updated | ^0.16.0 | ^0.17.0 |

[#482][#482]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#482]: https://github.com/spencerbeggs/tsdoctor/pull/482

## 0.7.0

### Breaking Changes

- The `effect` peer dependency is now `~4.2.0`, and every `@effected/*` peer moves to its release built on Effect 4.2. Projects still on Effect 4.1 must upgrade to Effect 4.2 and the matching `@effected/*` releases before installing this version. The `@effected/*` releases built on Effect 4.1 declare an `effect` peer of `~4.1`, so the two lines cannot be mixed.

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | 0.20.0 | 0.21.0 |
| @effected/package-json | peerDependency | updated | ^0.33.0 | ^0.34.0 |
| @effected/schema-org | peerDependency | updated | ^0.15.0 | ^0.16.0 |
| effect | peerDependency | updated | ~4.1.0 | ~4.2.0 |

## 0.6.6

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.32.0 | ^0.33.0 |

## 0.6.5

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.20.0 | 0.20.0 |

## 0.6.4

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.19.0 | ^0.20.0 |
| @effected/package-json | peerDependency | updated | ^0.31.1 | ^0.32.0 |
| @effected/schema-org | peerDependency | updated | ^0.14.0 | ^0.15.0 |
| effect | peerDependency | updated | ~4.1.2 | ~4.1.0 |

[#410][#410]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/spencerbeggs/tsdoctor/pull/410

## 0.6.3

### Build System

- Built with `effected package build` instead of `@savvy-web/bundler` and `@savvy-web/rspress-builder`; the published entry points and file layout are unchanged
- The RSPress runtime still ships one file per source, with `import.meta.env.SSG_MD` left for RSPress to resolve [#408][#408]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.31.0 | ^0.31.1 |

[#408][#408]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#408]: https://github.com/spencerbeggs/tsdoctor/pull/408

## 0.6.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.30.0 | ^0.31.0 |

[#404][#404]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#404]: https://github.com/spencerbeggs/tsdoctor/pull/404

## 0.6.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.29.0 | ^0.30.0 |

[#395][#395]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#395]: https://github.com/spencerbeggs/tsdoctor/pull/395

## 0.6.0

### Breaking Changes

- The `effect` peer dependency is now `~4.1.2`, and every `@effected/*` peer moves to its next minor release. Projects must upgrade to Effect 4.1.2 and the matching `@effected/*` releases before installing this version. [#391][#391]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.18.0 | ^0.19.0 |
| @effected/package-json | peerDependency | updated | ^0.28.0 | ^0.29.0 |
| @effected/schema-org | peerDependency | updated | ^0.13.0 | ^0.14.0 |
| effect | peerDependency | updated | ~4.1.1 | ~4.1.2 |

[#391][#391]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#391]: https://github.com/spencerbeggs/tsdoctor/pull/391

## 0.5.0

### Breaking Changes

- The `effect` peer dependency is now `~4.1.1`, and every `@effected/*` peer moves to its release built on Effect 4.1. Projects still on Effect 4.0 must upgrade to Effect 4.1 before installing this version. The `@effected/*` releases built on Effect 4.0 cannot load under Effect 4.1, so the two lines cannot be mixed. [#387][#387]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.17.0 | ^0.18.0 |
| @effected/package-json | peerDependency | updated | ^0.27.0 | ^0.28.0 |
| @effected/schema-org | peerDependency | updated | ^0.12.0 | ^0.13.0 |
| effect | peerDependency | updated | ^4.0.7 | ~4.1.1 |

[#387][#387]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#387]: https://github.com/spencerbeggs/tsdoctor/pull/387

## 0.4.13

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.16.1 | ^0.17.0 |
| @effected/package-json | peerDependency | updated | ^0.26.0 | ^0.27.0 |
| @effected/schema-org | peerDependency | updated | ^0.11.0 | ^0.12.0 |
| effect | peerDependency | updated | ^4.0.6 | ^4.0.7 |

[#384][#384]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#384]: https://github.com/spencerbeggs/tsdoctor/pull/384

## 0.4.12

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.16.0 | ^0.16.1 |
| @effected/package-json | peerDependency | updated | ^0.25.0 | ^0.26.0 |

[#368][#368]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#368]: https://github.com/spencerbeggs/tsdoctor/pull/368

## 0.4.11

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.24.0 | ^0.25.0 |

[#363][#363]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#363]: https://github.com/spencerbeggs/tsdoctor/pull/363

## 0.4.10

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.15.0 | ^0.16.0 |
| @effected/package-json | peerDependency | updated | ^0.23.0 | ^0.24.0 |
| @effected/schema-org | peerDependency | updated | ^0.10.0 | ^0.11.0 |
| effect | peerDependency | updated | ^4.0.5 | ^4.0.6 |

[#358][#358]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#358]: https://github.com/spencerbeggs/tsdoctor/pull/358

## 0.4.9

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.14.0 | ^0.15.0 |
| @effected/package-json | peerDependency | updated | ^0.22.0 | ^0.23.0 |
| @effected/schema-org | peerDependency | updated | ^0.9.0 | ^0.10.0 |
| effect | peerDependency | updated | ^4.0.4 | ^4.0.5 |

[#350][#350]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#350]: https://github.com/spencerbeggs/tsdoctor/pull/350

## 0.4.8

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.13.0 | ^0.14.0 |
| @effected/package-json | peerDependency | updated | ^0.21.0 | ^0.22.0 |
| @effected/schema-org | peerDependency | updated | ^0.8.0 | ^0.9.0 |
| effect | peerDependency | updated | ^4.0.3 | ^4.0.4 |

[#347][#347]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#347]: https://github.com/spencerbeggs/tsdoctor/pull/347

## 0.4.7

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.12.1 | ^0.13.0 |
| @effected/package-json | peerDependency | updated | ^0.20.0 | ^0.21.0 |
| @effected/schema-org | peerDependency | updated | ^0.7.0 | ^0.8.0 |
| effect | peerDependency | updated | 4.0.2 | ^4.0.3 |

[#340][#340]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#340]: https://github.com/spencerbeggs/tsdoctor/pull/340

## 0.4.6

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.12.0 | ^0.12.1 |
| effect | peerDependency | updated | ^4.0.2 | 4.0.2 |

[#338][#338]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#338]: https://github.com/spencerbeggs/tsdoctor/pull/338

## 0.4.5

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.11.0 | ^0.12.0 |
| effect | peerDependency | updated | ^4.0.0 | ^4.0.2 |

[#326][#326]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#326]: https://github.com/spencerbeggs/tsdoctor/pull/326

## 0.4.4

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.10.0 | ^0.11.0 |
| @effected/package-json | peerDependency | updated | ^0.19.0 | ^0.20.0 |
| @effected/schema-org | peerDependency | updated | ^0.6.0 | ^0.7.0 |
| effect | peerDependency | updated | 4.0.0-rc.118 | ^4.0.0 |

[#318][#318]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#318]: https://github.com/spencerbeggs/tsdoctor/pull/318

## 0.4.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | dependency | updated | ^0.9.0 | ^0.10.0 |
| @effected/package-json | peerDependency | updated | ^0.18.0 | ^0.19.0 |
| @effected/schema-org | peerDependency | updated | ^0.5.0 | ^0.6.0 |
| effect | peerDependency | updated | 4.0.0-rc.117 | 4.0.0-rc.118 |

[#299][#299]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#299]: https://github.com/spencerbeggs/tsdoctor/pull/299

## 0.4.2

### Bug Fixes

- Replaced regular expressions that could backtrack polynomially on adversarial input with linear scans or non-overlapping patterns: `.d.ts` excerpt and code-fence trimming in `ApiExtractedPackage`, llms.txt link-line and `llms-full.txt` section parsing, `deriveSiteUrl`'s slash trimming, and HTML tag stripping in the `ParametersTable` and `EnumMembersTable` SSG-MD output. Output is unchanged. [#296][#296]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#296]: https://github.com/spencerbeggs/tsdoctor/pull/296

## 0.4.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.17.0 | ^0.18.0 |

[#293][#293]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#293]: https://github.com/spencerbeggs/tsdoctor/pull/293

## 0.4.0

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/spdx | peerDependency | removed | ^0.9.0 | — |
| @effected/spdx | dependency | added | — | ^0.9.0 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.3.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.16.0 | ^0.17.0 |
| @effected/schema-org | peerDependency | updated | ^0.4.0 | ^0.5.0 |
| @effected/spdx | peerDependency | updated | ^0.8.0 | ^0.9.0 |
| effect | peerDependency | updated | 4.0.0-rc.116 | 4.0.0-rc.117 |

[#281][#281]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#281]: https://github.com/spencerbeggs/tsdoctor/pull/281

## 0.3.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.15.1 | ^0.16.0 |
| @effected/schema-org | peerDependency | updated | ^0.3.1 | ^0.4.0 |
| @effected/spdx | peerDependency | updated | ^0.7.1 | ^0.8.0 |
| effect | peerDependency | updated | 4.0.0-rc.115 | 4.0.0-rc.116 |

[#270][#270]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#270]: https://github.com/spencerbeggs/tsdoctor/pull/270

## 0.3.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.15.0 | ^0.15.1 |
| @effected/schema-org | peerDependency | updated | ^0.3.0 | ^0.3.1 |
| @effected/spdx | peerDependency | updated | ^0.7.0 | ^0.7.1 |

[#264][#264]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#264]: https://github.com/spencerbeggs/tsdoctor/pull/264

## 0.3.0

### Bug Fixes

- fixes pnpm 12 circular dependnecy issues [#260][#260]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#260]: https://github.com/spencerbeggs/tsdoctor/pull/260

## 0.2.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.14.0 | ^0.15.0 |
| @effected/schema-org | peerDependency | updated | ^0.2.0 | ^0.3.0 |
| @effected/spdx | peerDependency | updated | ^0.6.0 | ^0.7.0 |
| effect | peerDependency | updated | 4.0.0-rc.112 | 4.0.0-rc.115 |

[#237][#237]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#237]: https://github.com/spencerbeggs/tsdoctor/pull/237

## 0.2.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/package-json | peerDependency | updated | ^0.13.0 | ^0.14.0 |
| @effected/schema-org | peerDependency | updated | ^0.1.0 | ^0.2.0 |
| @effected/spdx | peerDependency | updated | ^0.5.0 | ^0.6.0 |
| effect | peerDependency | updated | 4.0.0-rc.109 | 4.0.0-rc.112 |

[#221][#221]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#221]: https://github.com/spencerbeggs/tsdoctor/pull/221

## 0.2.0

### Breaking Changes

- `SeoPageInput.title` (and `OpenGraphMetadata.title`) is now a **required**
  field — every caller must supply the page title used for `og:title` and
  `twitter:title`. `siteName` is a new optional field for `og:site_name`. The
  `ogAltText` helper is removed; a caller now composes its own fallback alt
  text rather than relying on a package-supplied wording. This package is
  still on a 0.x line, so the break ships as a minor per semver's pre-1.0
  convention. [#215][#215]

### Features

- `headTags` (and `createPageMetadata`) now emit `og:title`, `og:site_name`
  (when a site name is given) and `twitter:title` alongside the existing
  Open Graph and Twitter tags:

```ts
import { headTags } from "@tsdoctor/seo";

const tags = headTags({
	siteUrl,
	pageRoute,
	title: "MyClass",
	siteName: "my-package",
	description,
	publishedTime,
	modifiedTime,
});
```

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#215]: https://github.com/spencerbeggs/tsdoctor/pull/215

## 0.1.2

### Maintenance

- Force package bumps

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.1.1

### Bug Fixes

#### Use catalog:effected for Peer Dependencies

- Switch to strict versioning of peer dependencies via `@effected/pnpm-plugin-effect` to keep disapline of release cycle.

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.1.0

### Features

- First release of `@tsdoctor/seo`: framework-neutral `<head>` metadata for static TypeScript API documentation sites, factored out so a future adapter (VitePress and beyond) can render the same tags an RSPress site does.

#### `Seo.headTags`

- One seam that decides which `<head>` tags a page gets — a canonical link, Open Graph, Twitter card, and a schema.org JSON-LD script — returned as a neutral `HeadTag[]` for an adapter to render into whatever its framework calls a head entry.

#### Canonical URLs

- `deriveSiteUrl`, `canonicalUrl` and `resolveUrl` join a configured site origin with a page route in the documented `siteOrigin + base + routePath` order, falling back to a root-relative URL when no origin is configured.

#### Open Graph and Twitter cards

- `openGraphTags` and `twitterTags` derive the full OG block (title, description, type, URL, article section and timestamps, plus the image when one is configured) and the matching Twitter card tags from the same page facts.

#### Attribution

- `attributionFacts` derives author, maintainers, license and repository facts from a package's `package.json`, decoded through `@effected/package-json`'s `PackageManifest`. A field that cannot be derived is left out rather than guessed — every value here ends up in markup a crawler reads as authoritative.

#### Structured data (JSON-LD)

- `packageContext` plus `derive` / `deriveScriptBody` build a schema.org `@graph` per page: a `SoftwareSourceCode` node for the package, a `TechArticle` node for the page, an `APIReference` node for the documented symbol, and a `Person` node per credited author or maintainer, all linked to each other. Validated offline against `@effected/schema-org`'s conformance checker.

- Every derivation degrades rather than fails: a misconfigured image or an unassemblable graph renders the page without that tag rather than aborting the build.

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.1.0

### Features

- First release of `@tsdoctor/seo`: framework-neutral `<head>` metadata for static TypeScript API documentation sites, factored out so a future adapter (VitePress and beyond) can render the same tags an RSPress site does.

#### `Seo.headTags`

- One seam that decides which `<head>` tags a page gets — a canonical link, Open Graph, Twitter card, and a schema.org JSON-LD script — returned as a neutral `HeadTag[]` for an adapter to render into whatever its framework calls a head entry.

#### Canonical URLs

- `deriveSiteUrl`, `canonicalUrl` and `resolveUrl` join a configured site origin with a page route in the documented `siteOrigin + base + routePath` order, falling back to a root-relative URL when no origin is configured.

#### Open Graph and Twitter cards

- `openGraphTags` and `twitterTags` derive the full OG block (title, description, type, URL, article section and timestamps, plus the image when one is configured) and the matching Twitter card tags from the same page facts.

#### Attribution

- `attributionFacts` derives author, maintainers, license and repository facts from a package's `package.json`, decoded through `@effected/package-json`'s `PackageManifest`. A field that cannot be derived is left out rather than guessed — every value here ends up in markup a crawler reads as authoritative.

#### Structured data (JSON-LD)

- `packageContext` plus `derive` / `deriveScriptBody` build a schema.org `@graph` per page: a `SoftwareSourceCode` node for the package, a `TechArticle` node for the page, an `APIReference` node for the documented symbol, and a `Person` node per credited author or maintainer, all linked to each other. Validated offline against `@effected/schema-org`'s conformance checker.

- Every derivation degrades rather than fails: a misconfigured image or an unassemblable graph renders the page without that tag rather than aborting the build. [#186][#186]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#186]: https://github.com/spencerbeggs/tsdoctor/pull/186
