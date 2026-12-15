import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingBatch } from './ManufacturingBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WarehouseOperation {
  export type PropertyKeys =
    | 'accidentFreeLedgerEntry'
    | 'createdAt'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationId'
    | 'robotUnitId'
    | 'throughputRate'
    | 'updatedAt'
    | 'validationDigest'
    | 'warehouseZone';

  export interface Links {
    readonly handledBatches: ManufacturingBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccidentFreeLedgerEntry'
     */
    readonly accidentFreeLedgerEntry: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RobotUnitId'
     */
    readonly robotUnitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThroughputRate'
     */
    readonly throughputRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WarehouseZone'
     */
    readonly warehouseZone: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WarehouseOperation, WarehouseOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseOperation.Props = keyof WarehouseOperation.Props,
  > = $Osdk.Instance<WarehouseOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseOperation.Props = keyof WarehouseOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WarehouseOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WarehouseOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WarehouseOperation.ObjectSet;
    props: WarehouseOperation.Props;
    linksType: WarehouseOperation.Links;
    strictProps: WarehouseOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'WarehouseOperation';
    description: 'A robotic warehouse handling operation covering storage, retrieval, and dispatch of tobacco product batches under governor supervision.';
    displayName: 'Warehouse Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      handledBatches: $ObjectMetadata.Link<ManufacturingBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccidentFreeLedgerEntry'
       */
      accidentFreeLedgerEntry: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotUnitId'
       */
      robotUnitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThroughputRate'
       */
      throughputRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WarehouseZone'
       */
      warehouseZone: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WarehouseOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const WarehouseOperation = {
  type: 'object',
  apiName: 'WarehouseOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WarehouseOperation',
  },
} satisfies WarehouseOperation & { internalDoNotUseMetadata: { rid: string } } as WarehouseOperation;
