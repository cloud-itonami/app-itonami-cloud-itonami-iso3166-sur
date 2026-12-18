<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-iso3166-sur — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1`
- **Display Name**: ISO3166-SUR Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `iso3166SurToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iso3166SurToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Iso3166SurSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISO3166-SUR).
- `Iso3166SurConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.KuniChiikiBunrui.
- `Iso3166SurCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISO3166-SUR concepts to external registries.
- `Iso3166SurReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISO3166-SUR.
