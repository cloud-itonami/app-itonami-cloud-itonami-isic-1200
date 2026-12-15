import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchWarehouseOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accidentFreeLedgerEntry: {
      displayName: 'AccidentFreeLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotUnitId: {
      displayName: 'RobotUnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throughputRate: {
      displayName: 'ThroughputRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    warehouseZone: {
      displayName: 'WarehouseZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a robotic unit to a warehouse operation by setting the robotUnitId and recording the dispatchTimestamp for robotic execution.
   */
  export interface Params {
    readonly accidentFreeLedgerEntry?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly robotUnitId: ActionParam.PrimitiveType<'string'>;

    readonly throughputRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warehouseZone: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a robotic unit to a warehouse operation by setting the robotUnitId and recording the dispatchTimestamp for robotic execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchWarehouseOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchWarehouseOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a robotic unit to a warehouse operation by setting the robotUnitId and recording the dispatchTimestamp for robotic execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [accidentFreeLedgerEntry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} robotUnitId
 * @param {ActionParam.PrimitiveType<"double">} [throughputRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} warehouseZone
 */
export interface dispatchWarehouseOperation extends ActionDefinition<dispatchWarehouseOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchWarehouseOperation';
    description: 'Assigns a robotic unit to a warehouse operation by setting the robotUnitId and recording the dispatchTimestamp for robotic execution.';
    displayName: 'Dispatch Warehouse Operation';
    modifiedEntities: {
      WarehouseOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchWarehouseOperation.ParamsDefinition;
    rid: 'ri.action.dispatch-warehouse-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-warehouse-operation';

    signatures: dispatchWarehouseOperation.Signatures;
  };
  apiName: 'dispatchWarehouseOperation';
  type: 'action';
  unsanitizedApiName: 'dispatch-warehouse-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchWarehouseOperation: dispatchWarehouseOperation = {
  apiName: 'dispatchWarehouseOperation',
  type: 'action',
  unsanitizedApiName: 'dispatch-warehouse-operation',
  osdkMetadata: $osdkMetadata,
};
