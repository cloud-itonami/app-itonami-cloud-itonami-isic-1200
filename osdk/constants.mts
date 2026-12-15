export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1200" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-120-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tobaccomanufacturingontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1200" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tobacco Products Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC 1200 tobacco manufacturing covering batch production, equipment maintenance, excise compliance, and robotic warehouse operations under the TobaccoOps-LLM advisor and indepen" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tobacco-manufacturing-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManufacturingBatch": "batchId",
  "ProductionEquipment": "equipmentId",
  "ExciseComplianceRecord": "complianceId",
  "WarehouseOperation": "operationId",
  "GovernorAuditEntry": "auditEntryId",
  "AdvisorDraft": "draftId"
} as const;
export const ACTION_BINDINGS = {
  "approve-manufacturing-batch": {
    "objectType": "ManufacturingBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "ProductionEquipment",
    "primaryKey": "equipmentId"
  },
  "file-excise-compliance": {
    "objectType": "ExciseComplianceRecord",
    "primaryKey": "complianceId"
  },
  "dispatch-warehouse-operation": {
    "objectType": "WarehouseOperation",
    "primaryKey": "operationId"
  },
  "submit-advisor-draft-for-review": {
    "objectType": "AdvisorDraft",
    "primaryKey": "draftId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
