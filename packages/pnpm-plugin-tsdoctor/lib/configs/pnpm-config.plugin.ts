import { PnpmConfigPlugin } from "rolldown-pnpm-config";

// The annotation names the return type, which inference would have to reach through rolldown, not a dependency here.
const plugin: ReturnType<typeof PnpmConfigPlugin> = PnpmConfigPlugin({
	name: "@tsdoctor/pnpm-plugin-tsdoctor",
	catalogs: {
		/**
		 * The RSPress adapter and the framework it peers on, consumed as `catalog:rspress`
		 * (dependencies) and `catalog:rspress:peers` (peers). The framework `peer` ranges ARE
		 * the adapter's published peer ranges: `platforms/rspress` declares its peers as
		 * `catalog:rspress:peers`, so a consumer on this catalog installs an RSPress the adapter
		 * accepts.
		 *
		 * `rspress-plugin-api-extractor` is the sync-owned entry: `pnpm catalog:sync` keeps it at
		 * its next release version, never edit it by hand. The framework entries move only through
		 * the user-run `pnpm:up`, which shows the adapter read-only and never moves it.
		 *
		 * `@tsdoctor/pnpm-plugin-tsdoctor` is deliberately ABSENT from every catalog here and must
		 * stay absent. It is the package these catalogs ship inside: catalogue it, and every catalog
		 * rewrite bumps the plugin, which invalidates the catalog, which writes another changeset,
		 * an infinite release loop. The omission is the termination condition, not an oversight.
		 */
		rspress: {
			packages: {
				"@rspress/core": {
					dependency: "^2.2.0",
					peer: { value: "^2.2.0", strategy: "lock-minor" },
				},
				react: {
					dependency: "^19.3.1",
					peer: { value: "^19.3.0", strategy: "lock-minor" },
				},
				"react-dom": {
					dependency: "^19.3.1",
					peer: { value: "^19.3.0", strategy: "lock-minor" },
				},
				"@types/react": {
					dependency: "^19.3.4",
					peer: { value: "^19.3.0", strategy: "lock-minor" },
				},
				"@types/react-dom": {
					dependency: "^19.3.0",
					peer: { value: "^19.3.0", strategy: "lock-minor" },
				},
				"@types/node": {
					dependency: "^26.6.12",
					peer: { value: "^26.6.0", strategy: "lock-minor" },
				},
				// The official plugins an api-extractor site almost always installs beside it; served here so a
				// site takes every RSPress piece from one catalog. Peers carried over from silk's `docs` catalog.
				"@rspress/plugin-sitemap": {
					dependency: "^2.2.0",
					peer: { value: "^2.2.0", strategy: "lock" },
				},
				"rspress-plugin-mermaid": {
					dependency: "^2.0.0",
					peer: { value: "^2.0.0", strategy: "lock" },
				},
				"rspress-plugin-api-extractor": {
					dependency: "^0.21.29",
					peer: { value: "^0.21.0", strategy: "lock-minor" },
					source: "workspace",
				},
			},
		},
		/**
		 * The VitePress adapter and the framework it peers on, consumed as `catalog:vitepress`
		 * (dependencies) and `catalog:vitepress:peers` (peers). `platforms/vitepress` declares its
		 * `vitepress` peer as `catalog:vitepress:peers`.
		 *
		 * VitePress 2 is still a prerelease, so its peer is `lock`ed to the exact alpha the adapter
		 * is built against. `vitepress-plugin-api-extractor` is this catalog's sync-owned entry, as
		 * the RSPress adapter is in `rspress`; `vitepress` itself moves only through `pnpm:up`.
		 */
		vitepress: {
			packages: {
				vitepress: {
					dependency: "^2.0.0-alpha.21",
					peer: { value: "^2.0.0-alpha.21", strategy: "lock" },
				},
				"@shikijs/vitepress-twoslash": {
					dependency: "^4.6.1",
					peer: { value: "^4.6.1", strategy: "lock" },
				},
				"@types/node": {
					dependency: "^26.6.12",
					peer: { value: "^26.6.0", strategy: "lock-minor" },
				},
				"vitepress-plugin-api-extractor": {
					dependency: "^0.6.28",
					peer: { value: "^0.6.0", strategy: "lock-minor" },
					source: "workspace",
				},
			},
		},
	},
	// The adapters' own releases install the day they ship: the catalog sync and the release that
	// carries it assume a fresh adapter version resolves at once. ONLY the adapters are served.
	// Lists union across plugins and a consumer cannot subtract an entry, so serving a third-party
	// name (RSPress, React, VitePress) would switch off every consumer's quarantine for it.
	minimumReleaseAgeExclude: ["rspress-plugin-api-extractor", "vitepress-plugin-api-extractor"],
	// What `rolldown-pnpm-config sync` owns: each catalog's adapter entry (its only `source: "workspace"`
	// entry), kept at the adapter's next release version. Sync moves nothing else; the framework entries
	// are npm-sourced and move only through `pnpm:up`. One run covers both pairs with one changeset and
	// one commit, whose scope a multi-pair sync requires. Both served catalogs are synced, so `--local`
	// excludes both (and their `:peers` twins) from its pnpm-workspace.yaml comparison by default.
	sync: {
		catalogs: [
			{ catalog: "rspress", members: { scope: "rspress-plugin-api-extractor" } },
			{ catalog: "vitepress", members: { scope: "vitepress-plugin-api-extractor" } },
		],
		commit: { scope: "pnpm-plugin-tsdoctor" },
	},
	// Peer ranges the adapters' dependency trees need widened, written as `overrides` with `:peer`
	// (pnpm 13 does not read `peerDependencyRules`). A `:peer` override REPLACES the declared range
	// instead of adding to it, so each value lists every version accepted, the upstream ones included.
	//
	// - `twoslash` and `twoslash-vue` declare `typescript ^5.5.0 || ^6.0.0`. A site whose own
	//   toolchain is on TypeScript 7 would otherwise get an unmet-peer report for them. These came
	//   from silk's pnpm plugin until it dropped them as tsdoctor's to own. `@shikijs/twoslash`
	//   (`>=5.5.0`), `@typescript/vfs` and `vue` (`*`) already accept every version and need no rule.
	// - `@napi-rs/wasm-runtime` names the emnapi betas one at a time, and rspack's wasm binding can
	//   pin a newer beta than the runtime it ships beside lists.
	overrides: {
		rules: {
			"twoslash>typescript:peer": "^5.5.0 || ^6.0.0 || ^7.0.0 || ^7.1.0-beta",
			"twoslash-vue>typescript:peer": "^5.5.0 || ^6.0.0 || ^7.0.0 || ^7.1.0-beta",
			"@napi-rs/wasm-runtime>@emnapi/core:peer": "^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3 || 2.0.0-beta.4",
			"@napi-rs/wasm-runtime>@emnapi/runtime:peer": "^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3 || 2.0.0-beta.4",
		},
	},
	// Export-only: `pnpm:export` writes this repository's own pnpm-workspace.yaml. Here the config
	// dependencies install the day they ship, and so does Vitest: this repo's `vitest` catalog
	// moves only through a deliberate `pnpm:up`, so a quarantine would only block the upgrade it
	// was chosen for. That reasoning holds for this repo, not for consumers, which is why these
	// entries are local. Ignored by the build and the shipped pnpmfile.
	local: {
		minimumReleaseAgeExclude: {
			value: ["@effected/pnpm-plugin-effected", "@savvy-web/pnpm-plugin-silk", "@okfit/pnpm-plugin-okfit"],
			strategy: "union",
		},
	},
});

export default plugin;
