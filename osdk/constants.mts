export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7315" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.glassworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7315" as const;
export const ONTOLOGY_DISPLAY_NAME = "Glass Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7315 (Glass Makers, Cutters, Grinders and Finishers) covering workshop crew scheduling, glass task tracking, supply coordination, and governor-gated decision governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/glass-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GlassWorkshopCrew": "entityId",
  "GlassTaskRecord": "entityId",
  "GlassSupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "GlassAuditLedgerEntry": "entityId",
  "GlassAdvisorAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workshop-crew": {
    "objectType": "GlassWorkshopCrew",
    "primaryKey": "entityId"
  },
  "assign-glass-task": {
    "objectType": "GlassTaskRecord",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "GlassSupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "GlassAuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
