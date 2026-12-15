import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileExciseCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceId: {
      displayName: 'ComplianceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    controlledSubstanceAuditScore: {
      displayName: 'ControlledSubstanceAuditScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    healthWarningVerified: {
      displayName: 'HealthWarningVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulatoryJurisdiction: {
      displayName: 'RegulatoryJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a new excise compliance filing by setting the filingDate timestamp and recording the healthWarningVerified and controlledSubstanceAuditScore values.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceId: ActionParam.PrimitiveType<'string'>;

    readonly controlledSubstanceAuditScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthWarningVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly regulatoryJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new excise compliance filing by setting the filingDate timestamp and recording the healthWarningVerified and controlledSubstanceAuditScore values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileExciseCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileExciseCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new excise compliance filing by setting the filingDate timestamp and recording the healthWarningVerified and controlledSubstanceAuditScore values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} complianceId
 * @param {ActionParam.PrimitiveType<"double">} [controlledSubstanceAuditScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} healthWarningVerified
 * @param {ActionParam.PrimitiveType<"string">} regulatoryJurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileExciseCompliance extends ActionDefinition<fileExciseCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileExciseCompliance';
    description: 'Submits a new excise compliance filing by setting the filingDate timestamp and recording the healthWarningVerified and controlledSubstanceAuditScore values.';
    displayName: 'File Excise Compliance';
    modifiedEntities: {
      ExciseComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileExciseCompliance.ParamsDefinition;
    rid: 'ri.action.file-excise-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-excise-compliance';

    signatures: fileExciseCompliance.Signatures;
  };
  apiName: 'fileExciseCompliance';
  type: 'action';
  unsanitizedApiName: 'file-excise-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileExciseCompliance: fileExciseCompliance = {
  apiName: 'fileExciseCompliance',
  type: 'action',
  unsanitizedApiName: 'file-excise-compliance',
  osdkMetadata: $osdkMetadata,
};
