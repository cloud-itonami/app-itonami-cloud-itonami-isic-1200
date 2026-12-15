import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1200 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objManufacturingBatch = defineObject({
  apiName: "ManufacturingBatch",
  displayName: "Manufacturing Batch",
  pluralDisplayName: "Manufacturing Batchs",
  description: "A single production batch of tobacco products tracked from raw material intake through processing, packaging, and warehouse dispatch.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCode: str(),
    quantityUnits: int(),
    productionDate: ts(),
    status: str(),
    exciseTaxAmount: dbl(),
    governorApproved: bool(),
    operationId: str(),
    auditEntryId: str(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionEquipment = defineObject({
  apiName: "ProductionEquipment",
  displayName: "Production Equipment",
  pluralDisplayName: "Production Equipments",
  description: "A piece of manufacturing equipment used in tobacco processing, packaging, or warehouse handling, tracked for maintenance and operational status.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentName: str(),
    maintenanceIntervalDays: int(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    roboticCapability: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExciseComplianceRecord = defineObject({
  apiName: "ExciseComplianceRecord",
  displayName: "Excise Compliance Record",
  pluralDisplayName: "Excise Compliance Records",
  description: "A regulatory compliance record tracking excise tax obligations, health-warning labeling verification, and controlled-substance audit status for a manufacturing operation.",
  primaryKeyPropertyApiName: "complianceId",
  titlePropertyApiName: "complianceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceId: str(),
    regulatoryJurisdiction: str(),
    filingDate: ts(),
    healthWarningVerified: bool(),
    controlledSubstanceAuditScore: dbl(),
    escalationRequired: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseOperation = defineObject({
  apiName: "WarehouseOperation",
  displayName: "Warehouse Operation",
  pluralDisplayName: "Warehouse Operations",
  description: "A robotic warehouse handling operation covering storage, retrieval, and dispatch of tobacco product batches under governor supervision.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    warehouseZone: str(),
    robotUnitId: str(),
    dispatchTimestamp: ts(),
    accidentFreeLedgerEntry: bool(),
    throughputRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit ledger entry recording a decision made by the independent tobacco manufacturing governor, ensuring accident-free and compliant operations.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    governorDecision: str(),
    decisionTimestamp: ts(),
    reasoningTrace: str(),
    linkedBatchId: str(),
    accidentFree: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorDraft = defineObject({
  apiName: "AdvisorDraft",
  displayName: "Advisor Draft",
  pluralDisplayName: "Advisor Drafts",
  description: "A draft artifact produced by the TobaccoOps-LLM advisor containing proposed batch logging, maintenance schedules, or compliance escalations pending governor review.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    draftType: str(),
    generatedTimestamp: ts(),
    confidenceScore: dbl(),
    submittedForReview: bool(),
    reviewOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsEquipment = defineLink({
  apiName: "batchContainsEquipment",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "equipmentUsed",
      displayName: "equipmentUsed",
      pluralDisplayName: "equipmentUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionEquipment,
    metadata: {
      apiName: "batchesProduced",
      displayName: "batchesProduced",
      pluralDisplayName: "batchesProduced",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchRequiresCompliance = defineLink({
  apiName: "batchRequiresCompliance",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExciseComplianceRecord,
    metadata: {
      apiName: "coveredBatches",
      displayName: "coveredBatches",
      pluralDisplayName: "coveredBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkWarehouseHandlesBatch = defineLink({
  apiName: "warehouseHandlesBatch",
  one: {
    object: objWarehouseOperation,
    metadata: {
      apiName: "handledBatches",
      displayName: "handledBatches",
      pluralDisplayName: "handledBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "warehouseOperations",
      displayName: "warehouseOperations",
      pluralDisplayName: "warehouseOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkGovernorReviewsAudit = defineLink({
  apiName: "governorReviewsAudit",
  one: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "auditedBatches",
      displayName: "auditedBatches",
      pluralDisplayName: "auditedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditEntryId",
});

export const linkAdvisorDraftsForBatch = defineLink({
  apiName: "advisorDraftsForBatch",
  one: {
    object: objAdvisorDraft,
    metadata: {
      apiName: "draftedBatches",
      displayName: "draftedBatches",
      pluralDisplayName: "draftedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "advisorDrafts",
      displayName: "advisorDrafts",
      pluralDisplayName: "advisorDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const actionApproveManufacturingBatch = defineCreateObjectAction({
  objectType: objManufacturingBatch,
  apiName: "approve-manufacturing-batch",
  displayName: "Approve Manufacturing Batch",
  description: "Sets the governorApproved flag to true on a manufacturing batch after the independent governor has reviewed and approved the batch for production dispatch.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCode: reqStr(),
    quantityUnits: reqInt(),
    productionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objProductionEquipment,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Updates the lastMaintenanceDate timestamp and resets the operationalStatus to active for a piece of production equipment following a completed maintenance event.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentName: reqStr(),
    maintenanceIntervalDays: reqInt(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileExciseCompliance = defineCreateObjectAction({
  objectType: objExciseComplianceRecord,
  apiName: "file-excise-compliance",
  displayName: "File Excise Compliance",
  description: "Submits a new excise compliance filing by setting the filingDate timestamp and recording the healthWarningVerified and controlledSubstanceAuditScore values.",
  status: "active",
  parameterConfiguration: {
    complianceId: reqStr(),
    regulatoryJurisdiction: reqStr(),
    filingDate: reqTs(),
    healthWarningVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchWarehouseOperation = defineCreateObjectAction({
  objectType: objWarehouseOperation,
  apiName: "dispatch-warehouse-operation",
  displayName: "Dispatch Warehouse Operation",
  description: "Assigns a robotic unit to a warehouse operation by setting the robotUnitId and recording the dispatchTimestamp for robotic execution.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    warehouseZone: reqStr(),
    robotUnitId: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitAdvisorDraftForReview = defineCreateObjectAction({
  objectType: objAdvisorDraft,
  apiName: "submit-advisor-draft-for-review",
  displayName: "Submit Advisor Draft for Review",
  description: "Marks an advisor-generated draft as submittedForReview true, routing it to the independent tobacco manufacturing governor for approval or rejection.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    draftType: reqStr(),
    generatedTimestamp: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
