import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveManufacturingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditEntryId: {
      displayName: 'AuditEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftId: {
      displayName: 'DraftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    exciseTaxAmount: {
      displayName: 'ExciseTaxAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productCode: {
      displayName: 'ProductCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    quantityUnits: {
      displayName: 'QuantityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Sets the governorApproved flag to true on a manufacturing batch after the independent governor has reviewed and approved the batch for production dispatch.
   */
  export interface Params {
    readonly auditEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exciseTaxAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly productionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly quantityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the governorApproved flag to true on a manufacturing batch after the independent governor has reviewed and approved the batch for production dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveManufacturingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveManufacturingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the governorApproved flag to true on a manufacturing batch after the independent governor has reviewed and approved the batch for production dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditEntryId]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [draftId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [exciseTaxAmount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"timestamp">} productionDate
 * @param {ActionParam.PrimitiveType<"integer">} quantityUnits
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveManufacturingBatch extends ActionDefinition<approveManufacturingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveManufacturingBatch';
    description: 'Sets the governorApproved flag to true on a manufacturing batch after the independent governor has reviewed and approved the batch for production dispatch.';
    displayName: 'Approve Manufacturing Batch';
    modifiedEntities: {
      ManufacturingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: approveManufacturingBatch.ParamsDefinition;
    rid: 'ri.action.approve-manufacturing-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-manufacturing-batch';

    signatures: approveManufacturingBatch.Signatures;
  };
  apiName: 'approveManufacturingBatch';
  type: 'action';
  unsanitizedApiName: 'approve-manufacturing-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveManufacturingBatch: approveManufacturingBatch = {
  apiName: 'approveManufacturingBatch',
  type: 'action',
  unsanitizedApiName: 'approve-manufacturing-batch',
  osdkMetadata: $osdkMetadata,
};
