# Changelog

## 2026.12.26 (2026-12-26)


### Stack and tooling

* Upgrade to Bun 1.5.0, Node 26.15.1, TypeScript 7.1.2 and Nitro 3. Update integration dependencies and container fixtures. [#37](https://github.com/formless63/demo-starter-tanstack/pull/37)
* Set repository defaults for commit metadata and branch naming. [#36](https://github.com/formless63/demo-starter-tanstack/pull/36)
* Start calendar-based template releases and record the inherited version in `TEMPLATE_VERSION`.

### Features

* add opt-in Command System capability ([#19](https://github.com/formless63/demo-starter-tanstack/issues/19)) ([76d4ad6](https://github.com/formless63/demo-starter-tanstack/commit/76d4ad681a209611e93ca68ba8f888fde333f98f))
* add public-only PWA/offline lifecycle ([#29](https://github.com/formless63/demo-starter-tanstack/issues/29)) ([23dd690](https://github.com/formless63/demo-starter-tanstack/commit/23dd6900414c333b4ef6d12d6f58ee73c236e512))
* bounded Markdown / Code Content capability ([#23](https://github.com/formless63/demo-starter-tanstack/issues/23)) ([0ab1b55](https://github.com/formless63/demo-starter-tanstack/commit/0ab1b55aa605c5c25f9d3e412178859c07e71045))
* native v9 Data Table with controlled state and lifecycle gates ([#22](https://github.com/formless63/demo-starter-tanstack/issues/22)) ([003c5ad](https://github.com/formless63/demo-starter-tanstack/commit/003c5adf90fd45664b5869abae9c6f4166e1969b))


### Documentation

* organize evaluation and architecture reports under docs/ ([#32](https://github.com/formless63/demo-starter-tanstack/issues/32)) ([391dd3e](https://github.com/formless63/demo-starter-tanstack/commit/391dd3e8093bf0ccc168fc07eec23824536dc652))
* reconcile all 29 completed roadmap capabilities ([#33](https://github.com/formless63/demo-starter-tanstack/issues/33)) ([3d1b89e](https://github.com/formless63/demo-starter-tanstack/commit/3d1b89ec088250edf3dc997bc3c5abeb0241adc4))


### Maintenance

* Add charts visualization capability ([#20](https://github.com/formless63/demo-starter-tanstack/issues/20)) ([418b618](https://github.com/formless63/demo-starter-tanstack/commit/418b6189edc900e704badbc9f81f150fc8f4580f))
* Add optional S3 Object Storage capability ([1076159](https://github.com/formless63/demo-starter-tanstack/commit/1076159635044e0d1edb310f0f18c778ade02628))
* Add optional server Observability capability ([8caeedb](https://github.com/formless63/demo-starter-tanstack/commit/8caeedb93566c00f63b3c5736c8c85f4d7b896ca))
* Add Organizations, scoped Authorization and boolean Feature Flags ([#31](https://github.com/formless63/demo-starter-tanstack/issues/31)) ([2007023](https://github.com/formless63/demo-starter-tanstack/commit/20070230e95c8ae1e0ed05ba5a5eb5f7fc6b24d3))
* Add PostgreSQL background jobs capability ([1ef217b](https://github.com/formless63/demo-starter-tanstack/commit/1ef217b9a87face3b0dbb3d3edd2983e5560d7e4))
* Add production Compose deployment path ([1683a13](https://github.com/formless63/demo-starter-tanstack/commit/1683a13e11adec69841ef3a7df91968438bb4e88))
* Add repository guidance and working style documentation ([3dc3883](https://github.com/formless63/demo-starter-tanstack/commit/3dc38834e102d31f54e79d713b95b6241f4784d5))
* Add reusable API Platform capability ([293ce39](https://github.com/formless63/demo-starter-tanstack/commit/293ce39cdc05ad7621831ecdd256f78923f65d7c))
* Add reusable capability governance ([545ffbf](https://github.com/formless63/demo-starter-tanstack/commit/545ffbf23f4858c6d85690899ab3e0adfd58903f))
* Add settings.json for Gemini configuration ([2ae760b](https://github.com/formless63/demo-starter-tanstack/commit/2ae760be04167658531795f50a9101c0ea15c8e3))
* Adopt netlibs editing, previews, and spreadsheet imports ([4d8b86b](https://github.com/formless63/demo-starter-tanstack/commit/4d8b86b80b30f948e61cab1908e1f8c83a81e4ff))
* Adopt the netlibs provider packages ([#35](https://github.com/formless63/demo-starter-tanstack/issues/35)) ([7c65d3f](https://github.com/formless63/demo-starter-tanstack/commit/7c65d3fe8dea66d6028b1471b65c03f121cd0b1d))
* Align clean-install fixtures with refreshed dependency pins ([b6f6f0d](https://github.com/formless63/demo-starter-tanstack/commit/b6f6f0df83f2d5f45ae844f6c35eeac38d1b37dd))
* Align Garage 2.4.1 and shared Storage defaults with verified UI compatibility ([8c9d7bc](https://github.com/formless63/demo-starter-tanstack/commit/8c9d7bc2809b8ee1aed84a08075a4d9ab021ea90))
* Build a production-ready TanStack Start personal starter ([#1](https://github.com/formless63/demo-starter-tanstack/issues/1)) ([e5b8642](https://github.com/formless63/demo-starter-tanstack/commit/e5b86426919b774377af5998813affed26e4d6f5))
* **ci:** deduplicate checkpoint verification ([#14](https://github.com/formless63/demo-starter-tanstack/issues/14)) ([7479c36](https://github.com/formless63/demo-starter-tanstack/commit/7479c36e071d95fefe5ef964779085057987f9cd))
* Discover capability evaluations in governance test fixtures ([b7a273e](https://github.com/formless63/demo-starter-tanstack/commit/b7a273edbff415f48d7fca233bf63478d7287728))
* Fix auth parity and CI E2E coverage ([c531f5e](https://github.com/formless63/demo-starter-tanstack/commit/c531f5e1ff8179b902684d6ef8a8893986290fe8))
* Fix Node 26 CI fixture failures on main ([e821daa](https://github.com/formless63/demo-starter-tanstack/commit/e821daadc1251d34fe0dd9b73caf4b0cf63ab9c3))
* Implement optional SMTP Email capability and magic-link delivery ([157499d](https://github.com/formless63/demo-starter-tanstack/commit/157499dfcff656baca9816d0f578739a1a1b534f))
* Initial TanStack Start scaffold: auth, Drizzle DB, Projects feature, CI, and tests ([#2](https://github.com/formless63/demo-starter-tanstack/issues/2)) ([0a0758f](https://github.com/formless63/demo-starter-tanstack/commit/0a0758f173d01637e53e520acc0d20e161f9dc72))
* Integrate Flow / Canvas and Internationalization (25 opt-in capabilities) ([#30](https://github.com/formless63/demo-starter-tanstack/issues/30)) ([601f8b8](https://github.com/formless63/demo-starter-tanstack/commit/601f8b8606e2f92a64ea5beae7a2afdbe9f033c4))
* Integrate Import/Export and Ops/Admin ([#15](https://github.com/formless63/demo-starter-tanstack/issues/15)) ([74d46e9](https://github.com/formless63/demo-starter-tanstack/commit/74d46e9707b0f0274093a6b9641cbcafbd8b1f61))
* Integrate Invoice Ninja, Stripe, and Medusa providers ([#21](https://github.com/formless63/demo-starter-tanstack/issues/21)) ([b7ec663](https://github.com/formless63/demo-starter-tanstack/commit/b7ec6632feb2cebd2449bad58b2d7dfdfb76a9a4))
* Integrate verified Rich Text and File UI capabilities ([#27](https://github.com/formless63/demo-starter-tanstack/issues/27)) ([42b1b84](https://github.com/formless63/demo-starter-tanstack/commit/42b1b841014ee13b10d5e4821d95396a66f0ce3b))
* Merge capability wave integration: Webhooks, Audit Log and Cache ([7fd1f55](https://github.com/formless63/demo-starter-tanstack/commit/7fd1f55b89ced7d8f61db80403c71809598e117b))
* Productize starter capability workflows ([79c7011](https://github.com/formless63/demo-starter-tanstack/commit/79c7011a77a1ea7f0f55c67ac4d92d03bb3754a8))
* Publish full reference preview to GHCR; simplify roadmap ([#34](https://github.com/formless63/demo-starter-tanstack/issues/34)) ([58726cb](https://github.com/formless63/demo-starter-tanstack/commit/58726cb7614ffc39a12e5840212b9603d8c77a76))
* Refresh starter dependencies and move to Node 26 ([9b6870b](https://github.com/formless63/demo-starter-tanstack/commit/9b6870b0636a3ec3ea17e020ff11db1cb84eabe1))
* Refresh starter stack and make preview publishing manual ([617b8e9](https://github.com/formless63/demo-starter-tanstack/commit/617b8e949189944431ecd9f001f88c7fd6664d8c))
* Refresh verified Garage and Garage UI images ([49162d4](https://github.com/formless63/demo-starter-tanstack/commit/49162d42971397dfeafa41d9528b1dc9e2d26288))
* Register Jobs capability contract ([ad3c93c](https://github.com/formless63/demo-starter-tanstack/commit/ad3c93c8b50b5f837958b57d68857b61360e6430))
* Resolve audit blockers and add project onboarding and semantic appearance ([#4](https://github.com/formless63/demo-starter-tanstack/issues/4)) ([9a2f3a1](https://github.com/formless63/demo-starter-tanstack/commit/9a2f3a19c40189591b2b644789bce4f19a61228c))
* Retain Garage configuration and installed Storage evaluation notes ([cc77edc](https://github.com/formless63/demo-starter-tanstack/commit/cc77edc1ae8cc2a3d68df5507cc1894750f3ee20))
* Scale custom add-on authoring layout ([da4aed2](https://github.com/formless63/demo-starter-tanstack/commit/da4aed26fa94f759ce4981d4eadc7b08b33d2cf2))
* Share provider endpoint validation and restore rich text hydration ([4bd3932](https://github.com/formless63/demo-starter-tanstack/commit/4bd39328f3a54e21150b3d9c41b9f223fc7eb492))
* Synchronize Email, Webhooks, Audit and Cache v1 contracts ([#5](https://github.com/formless63/demo-starter-tanstack/issues/5)) ([e0805a2](https://github.com/formless63/demo-starter-tanstack/commit/e0805a2b3e451ca4ac5f99f399ab45abd5f187bf))
* Synchronize project agent hooks and capability done governance ([176014b](https://github.com/formless63/demo-starter-tanstack/commit/176014ba21daca66aba74e3da89156adbe908c53))
* Use published netlibs primitives in starter capabilities ([be0d911](https://github.com/formless63/demo-starter-tanstack/commit/be0d911626b3d8a2466f7408d1e836ee97d660e0))
* Validate agent harness changes in the completion quality gate ([0a28d4e](https://github.com/formless63/demo-starter-tanstack/commit/0a28d4e33ea414ae3f009875392853849db1803c))
