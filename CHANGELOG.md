# Changelog

## 0.1.34 — 2026-12-01

- **fix(mcp)**: send stdio-mode logs to stderr (#34)

## 0.1.33 — 2026-11-18

- **docs**: link the write-up series and the case study from Documentation (#33)

## 0.1.32 — 2026-11-17

- **feat(retrieval)**: report which communities a partial global answer lost (#31)

## 0.1.31 — 2026-11-17

- **feat(mcp)**: zero-config catalog entry and catalog-grade tool definitions (#32)

## 0.1.30 — 2026-11-16

- **chore(package)**: add repository, homepage, bugs, keywords and publishConfig (#30)

## 0.1.29 — 2026-11-02

- **docs(readme)**: embed the hosted-endpoint health badge (#26)

## 0.1.28 — 2026-11-02

- **docs(readme)**: link the browser demo in the 60-second section (#25)

## 0.1.27 — 2026-11-02

- **docs(readme)**: lead with attribution positioning, hosted 60s path, tool table (#23)

## 0.1.26 — 2026-11-02

- **feat(mcp)**: charge for the paid judgment tools instead of redacting them
- **feat(mcp)**: withhold the retraction root list on the anonymous public tier
- **feat(mcp)**: anonymous public read tier and RFC 9728 discovery documents
- **feat(mcp)**: anonymous public read tier for integrity judgments
- **feat(deploy)**: Hugging Face Space for the free status lookup
- **feat(deploy)**: single-container all-in-one variant for a throwaway host
- **feat(integrity)**: export a snapshot as a Hugging Face dataset
- **feat(integrity)**: zero-budget citation source and self-retraction roots
- **feat(integrity)**: harden harvester and add sample CLI
- **feat(integrity)**: retraction-propagation judgment products
- **fix(mcp)**: report the forwarded https origin in discovery metadata
- **fix(integrity)**: stop returning Retraction Watch free text, return dates
- **fix(export)**: one Hub config per table
- **fix(deploy)**: ship a node binary for the prisma db-push step
- **fix(deploy)**: generate the Prisma engine for the runtime's openssl
- **fix(deploy)**: link the bun binary the npm package actually ships
- **fix(x402)**: round judge latency and keep the settlement audit trail
- **fix(integrity)**: make coverage and confidence honest
- **fix(integrity)**: select real retraction notices from Retraction Watch rows
- **perf(integrity)**: stream Retraction Watch CSV and typecheck scripts
- **docs(mcp)**: the anonymous tier returns a payment requirement, not a free verdict
- **docs(mcp)**: document the anonymous read tier and its three settings
- **docs(readme)**: add mcpservers.org listing badge and hosted endpoint pointer
- **docs(mcp)**: document the hosted endpoint and the anonymous read tier
- **docs(deploy)**: correct the snapshot-load command and record the gotchas
- **chore(registry)**: publish the public read tier to the official MCP Registry
- **chore(hf-space)**: point the demo at the production endpoint
- **chore(dist)**: add the official MCP Registry descriptor
- **test(mcp)**: fail when the advertised price drifts from the registry
- **test(mcp)**: make the paywall probe assert the paid challenge, not a 400
- Merge pull request #22 from sadofriod/copilot/fix-failing-github-actions-job-test
- Restore package manifest changed by validation tooling
- Refactor MCP HTTP handler to satisfy CI lint limits
- Initial plan
- Merge pull request #20 from sadofriod/feat/judgment-integrity
- merge main into the judgment branch
- Revert "docs(mcp): document the hosted endpoint and the anonymous read tier"

## 0.1.25 — 2026-10-29

- **docs(x402)**: link the client-side wire format walkthrough

## 0.1.24 — 2026-10-29

- **docs(mcp)**: document the anonymous read tier and its three settings

## 0.1.23 — 2026-10-29

- **docs(readme)**: add mcpservers.org listing badge and hosted endpoint pointer

## 0.1.22 — 2026-10-28

- **feat(x402)**: authenticate against the Coinbase CDP facilitator
- **feat(mcp)**: make the paid API discoverable by agents, keep it out of shared config
- **feat(mcp)**: add x402 paid query API, dataset bundles and pilot tooling
- **fix(x402)**: address payment recovery review feedback
- **fix(obs)**: monotonic LLM latency and a server-timing header on paid routes
- **fix(mcp)**: bind exports to their dataset, lease the snapshot, catch prefixed keys
- **fix(x402)**: authenticate replays and never lose a paid settlement
- **fix(x402)**: make upto requirements payable by standard clients
- **fix(x402)**: treat CDP invalid-payment responses as 402, not a facilitator outage
- **fix(x402)**: reject a payee address the facilitator cannot settle to
- **refactor(x402)**: one pricing rule, a recoverable settle state, a shared slot
- **docs(x402)**: say what rolling back actually costs after migration 009
- **docs(x402)**: paid hostname serves only the paid paths
- **docs(x402)**: note that facilitator upto addresses rotate
- **docs(x402)**: deployment runbook and the two MCP hostnames
- **docs(x402)**: payee is chain-agnostic, asset and facilitator support are not
- **chore**: fix the glued .gitignore line
- **chore(mcp)**: drop the throwaway smoke harness from the branch
- **test(x402)**: cover the ledger SQL, the JWT path and the route table
- Merge pull request #19 from sadofriod/feat/x402-paid-query

## 0.1.21 — 2026-10-22


## 0.1.20 — 2026-10-22

- update npmignore

## 0.1.19 — 2026-10-22

- **feat(graph)**: preserve edge contributions and cache global answers
- **fix(incremental)**: address PR review feedback
- Merge pull request #18 from sadofriod/feat/edge-contributions-global-cache

## Unreleased

- **fix(mcp)**: reuse stored file fingerprints, replace source versions by label, and incrementally build isolated clones of the active snapshot.
- **fix(build)**: persist per-parent edge contributions so replay, concurrent writes, replacement, and deletion preserve other documents' weights.
- **fix(community)**: reuse summary rows for unchanged member/level identities and stabilize global Map input independently of cloned UUIDs and database row order.
- **feat(global-search)**: add opt-in persistent caching of completed answers with concurrent request deduplication; enabled by MCP.
- **migration**: add edge-contribution and global-query-cache tables. Legacy contribution provenance requires a fresh rebuild for historical correction; see the [MCP upgrade notes](integrations/mcp/README.md#database-initialization).

## 0.1.18 — 2026-10-20

- **fix(mcp)**: allow authenticated proxy hosts
- Merge pull request #17 from sadofriod/fix/mcp-authenticated-proxy-hosts

## 0.1.17 — 2026-10-19

- **fix(examples)**: normalize corpus and clarify MCP onboarding
- Merge pull request #16 from sadofriod/fix/benchmark-corpus-hermes-onboarding

## 0.1.16 — 2026-10-19

- **feat(examples)**: add Hermes and OpenClaw MCP scenarios
- **feat(examples)**: add Web3 dataset delivery
- **feat(mcp)**: add metered hosted access
- Merge pull request #12 from sadofriod/feat/mcp-metered-access
- Merge pull request #13 from sadofriod/feat/web3-dataset-delivery
- Merge pull request #14 from sadofriod/feat/agent-ecosystem-demos
- Fix project history probe review feedback
- Trim content in corpusHash for consistent hashing

## 0.1.15 — 2026-10-19

- **feat(workspace)**: add activity dashboard
- Merge pull request #11 from sadofriod/feat/workspace-activity-dashboard
- fix CI lint violations in activity dashboard

## 0.1.14 — 2026-10-14

- **fix**: add i18n for demo page

## 0.1.13 — 2026-10-14


## 0.1.12 — 2026-10-12

- **feat**: add React GraphRAG web showcase
- **feat**: improve GraphRAG retrieval and MCP workspace routing
- Merge pull request #10 from sadofriod/feat/workspace-routing-benchmark
- update readme
- optimize benchmark & global research

## 0.1.11 — 2026-10-10

- **feat(mcp)**: add Docker Compose GraphRAG server
- fix version number
- update version
- Merge pull request #8 from sadofriod/feat/mcp-docker-compose
- Bound MCP sessions and shared queries
- address commnets

## 0.1.9 — 2026-10-10

- update ci flow

## 0.1.9 — 2026-10-10

- **feat(global-search)**: impl GraphRAG global search
- **feat(community)**: add hierarchical communities
- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix(global-search)**: skip oversized reduce candidates
- **fix**: restore textSplit public subpath
- **fix**: address community detection review feedback
- **fix(community-summary)**: refresh summaries when inputs change
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **refactor(retrieval)**: make namespace explicit
- **refactor(text-split)**: modularize text splitting pipeline
- **docs**: note nullable legacy fingerprints
- **docs**: soften fingerprint schema contract
- **docs**: clarify community fingerprint format
- **docs**: note runtime fingerprint backfill behavior
- **docs**: add local demo
- **docs(changelog)**: update changelog for model adapter features
- **chore**: match prisma lockfile format
- **chore**: add prisma migration metadata
- **test**: scope retrieval claim overrides by id
- **test**: allow empty retrieval mock overrides
- **test**: cover claim-only summary refresh regression
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #9 from sadofriod/refactor/explicit-retrieval-namespace
- Merge pull request #7 from sadofriod/feat/hierarchical-communities
- Restore mocks in affected tests
- remove immutable type def
- Merge pull request #6 from sadofriod/refactor/text-split-modules
- Merge pull request #5 from sadofriod/fix/community-summary-fingerprint
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.8 — 2026-10-05

- **feat(global-search)**: impl GraphRAG global search
- **feat(community)**: add hierarchical communities
- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix(global-search)**: skip oversized reduce candidates
- **fix**: restore textSplit public subpath
- **fix**: address community detection review feedback
- **fix(community-summary)**: refresh summaries when inputs change
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **refactor(text-split)**: modularize text splitting pipeline
- **docs**: note nullable legacy fingerprints
- **docs**: soften fingerprint schema contract
- **docs**: clarify community fingerprint format
- **docs**: note runtime fingerprint backfill behavior
- **docs**: add local demo
- **docs(changelog)**: update changelog for model adapter features
- **chore**: match prisma lockfile format
- **chore**: add prisma migration metadata
- **test**: scope retrieval claim overrides by id
- **test**: allow empty retrieval mock overrides
- **test**: cover claim-only summary refresh regression
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #7 from sadofriod/feat/hierarchical-communities
- Restore mocks in affected tests
- remove immutable type def
- Merge pull request #6 from sadofriod/refactor/text-split-modules
- Merge pull request #5 from sadofriod/fix/community-summary-fingerprint
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.8 — 2026-10-03

- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix**: restore textSplit public subpath
- **fix**: address community detection review feedback
- **fix(community-summary)**: refresh summaries when inputs change
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **refactor(text-split)**: modularize text splitting pipeline
- **docs**: note nullable legacy fingerprints
- **docs**: soften fingerprint schema contract
- **docs**: clarify community fingerprint format
- **docs**: note runtime fingerprint backfill behavior
- **docs**: add local demo
- **docs(changelog)**: update changelog for model adapter features
- **chore**: match prisma lockfile format
- **chore**: add prisma migration metadata
- **test**: scope retrieval claim overrides by id
- **test**: allow empty retrieval mock overrides
- **test**: cover claim-only summary refresh regression
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #6 from sadofriod/refactor/text-split-modules
- Merge pull request #5 from sadofriod/fix/community-summary-fingerprint
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.8 — 2026-09-23

- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix**: address community detection review feedback
- **fix(community-summary)**: refresh summaries when inputs change
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **docs**: note nullable legacy fingerprints
- **docs**: soften fingerprint schema contract
- **docs**: clarify community fingerprint format
- **docs**: note runtime fingerprint backfill behavior
- **docs**: add local demo
- **docs(changelog)**: update changelog for model adapter features
- **chore**: match prisma lockfile format
- **chore**: add prisma migration metadata
- **test**: scope retrieval claim overrides by id
- **test**: allow empty retrieval mock overrides
- **test**: cover claim-only summary refresh regression
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #5 from sadofriod/fix/community-summary-fingerprint
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.8 — 2026-09-23

- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **docs**: add local demo
- **docs(changelog)**: update changelog for model adapter features
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.7 — 2026-09-22

- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
- **feat(adapter)**: add custom model adapter registry and provider support
- **fix(ci)**: avoid DATABASE_URL lookup during prisma generate
- **fix**: fix persisted edge counts and community namespace guard
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **docs(changelog)**: update changelog for model adapter features
- **ci**: automate changelog generation and version bump in CI workflow
- Merge pull request #3 from sadofriod/feat/complete-incremental-write
- fix ci error
- fix type and lint err
- Use Bun hashing in document diff
- Fix incremental review feedback
- export incremetal apis

## 0.1.7 — 2026-09-14

- **feat(build)**: Add incremental GraphRAG write and differential graph maintenance.
  - **Document Change Detection**: Implemented `diffDocuments` with SHA-256 content hashing to classify input files into `insert`, `update`, and `skip`, enabling early short-circuiting when files are unchanged.
  - **Cascade Document Pruning**: Added `deleteDocumentByTitle`, `deleteDocumentByParentId`, and `pruneStaleDocuments` to remove stale parent chunks, child embeddings, and associated claims upon document updates or explicit deletions.
  - **Differential Community Summary Updates**: Implemented topological fingerprinting (`computeCommunityFingerprint`) and differential persistence (`persistCommunitySummaries`) to reuse unchanged community summaries and embeddings at zero LLM cost while automatically pruning obsolete summaries.
  - **Public Incremental APIs**: Added `buildIncrementalRAG`, `startIncrementalBuild`, `deleteRAGDocument`, and enriched `BuildSummary` metrics with `insertedFiles`, `updatedFiles`, and `skippedFiles`.
- **docs**: Updated architecture diagrams and English/Chinese guides with incremental build instructions.

## 0.1.6 — 2026-09-06

- **feat(adapter)**: add custom model adapter registry and provider support
- **fix(release)**: align 0.1.6 version from npm base and update bump script
- **docs(changelog)**: update changelog for model adapter features
- **ci**: automate changelog generation and version bump in CI workflow

## 0.1.6 — 2026-09-06

- **feat(adapter)**: Add custom model adapter registry and provider support.
  - Pluggable LangChain model adapter layer supporting custom Chat and Embedding providers (e.g. Anthropic, Ollama, Google GenAI).
  - Configurable providers via environment variables (`RAG_SLICE_PROVIDER`, `RAG_JUDGE_PROVIDER`, `RAG_EMBED_PROVIDER`).
  - Exported adapter registration and resolution APIs: `registerChatAdapter`, `registerEmbeddingAdapter`, `resolveChatAdapter`, `resolveEmbeddingAdapter`, and `resetAdapters`.
- **refactor(retrieval)**: Centralize and normalize retrieval options parsing with fallback logic in `GraphRAGRetrievalService`.
- **perf(build)**: Optimize batch community summary persistence and LLM JSON parsing robustness.
- **docs**: Add custom model adapter usage examples and configuration documentation in English and Chinese.
- **ci**: Automate CHANGELOG extraction from git log and version bumping based on npm published version.

## 0.1.5 — 2026-09-02

- **fix(package)**: Support nested subpath exports in `package.json`.
- **fix(retrieval)**: Reduce phrase false negatives in retrieval scoring and document benchmark recall results.
- **fix(ci)**: Fix TS2345 type error in benchmark-recall evaluation.
- **docs**: Align README, architecture, and guides with actual GraphRAG implementation.
- **docs**: Add service usage, benchmark metrics, and comparison guidance.

## 0.1.3 — 2026-09-01

- **feat(package)**: Export submodule entrypoints (`input`, `namespace`, `retrieval`, `helper`, etc.).
- **fix(package)**: Rename npm package to `@ashes_born/graph-rag-ts`.
- **docs(contributing)**: Add Conventional Commits guidance and contribution workflow.

## 0.1.2 — 2026-09-01

- **ci**: Update npm release workflow and provenance configuration.

## 0.1.1 — 2026-09-01

- **chore**: Sync RAG engine implementation from upstream.
- **docs**: Translate repository documentation and codebase comments to English.
- **fix**: Restore test suite after translation cleanup.
- **ci**: Initialize npm publish GitHub Actions workflow.

## 0.1.0 — 2026-08-30

- Initial public release of the generated GraphRAG engine:
  - Markdown-aware ingestion: LLM-assisted slicing with deterministic fallback.
  - Leiden community detection via igraph WASM.
  - Hybrid retrieval (vector + keyword + graph reachability) with evidence-grounded answers.
  - Namespace-scoped multi-tenant data model.
  - Synthetic English sample corpus and an examples-based recall demo.
