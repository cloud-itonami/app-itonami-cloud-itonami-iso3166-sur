export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sur" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.surinamemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sur" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suriname Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service in Suriname, governing operator registration, regulatory fact catalog, procurement phases, and compliance approval workflows u" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/suriname-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "RegulatoryFact": "factId",
  "ProcurementPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "StatuteRecord": "statuteId",
  "CultureProfile": "profileId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-kvk": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "verify-regulatory-fact": {
    "objectType": "RegulatoryFact",
    "primaryKey": "factId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "compile-governor-graph": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "approve-request-approval": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "update-statute-status": {
    "objectType": "StatuteRecord",
    "primaryKey": "statuteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
