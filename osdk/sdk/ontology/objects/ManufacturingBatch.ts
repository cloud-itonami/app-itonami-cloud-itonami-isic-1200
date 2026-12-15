import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionEquipment } from './ProductionEquipment.js';
import type { ExciseComplianceRecord } from './ExciseComplianceRecord.js';
import type { WarehouseOperation } from './WarehouseOperation.js';
import type { GovernorAuditEntry } from './GovernorAuditEntry.js';
import type { AdvisorDraft } from './AdvisorDraft.js';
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

export namespace ManufacturingBatch {
  export type PropertyKeys =
    | 'auditEntryId'
    | 'batchId'
    | 'createdAt'
    | 'draftId'
    | 'egressPermitted'
    | 'exciseTaxAmount'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'operationId'
    | 'productCode'
    | 'productionDate'
    | 'quantityUnits'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisorDrafts: $SingleLinkAccessor<AdvisorDraft>;
    readonly auditEntries: $SingleLinkAccessor<GovernorAuditEntry>;
    readonly complianceRecords: ExciseComplianceRecord.ObjectSet;
    readonly equipmentUsed: ProductionEquipment.ObjectSet;
    readonly warehouseOperations: $SingleLinkAccessor<WarehouseOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditEntryId'
     */
    readonly auditEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftId'
     */
    readonly draftId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExciseTaxAmount'
     */
    readonly exciseTaxAmount: $PropType['double'] | undefined;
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
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductCode'
     */
    readonly productCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionDate'
     */
    readonly productionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityUnits'
     */
    readonly quantityUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManufacturingBatch, ManufacturingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = $Osdk.Instance<ManufacturingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManufacturingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManufacturingBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManufacturingBatch.ObjectSet;
    props: ManufacturingBatch.Props;
    linksType: ManufacturingBatch.Links;
    strictProps: ManufacturingBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'ManufacturingBatch';
    description: 'A single production batch of tobacco products tracked from raw material intake through processing, packaging, and warehouse dispatch.';
    displayName: 'Manufacturing Batch';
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
      advisorDrafts: $ObjectMetadata.Link<AdvisorDraft, false>;
      auditEntries: $ObjectMetadata.Link<GovernorAuditEntry, false>;
      complianceRecords: $ObjectMetadata.Link<ExciseComplianceRecord, true>;
      equipmentUsed: $ObjectMetadata.Link<ProductionEquipment, true>;
      warehouseOperations: $ObjectMetadata.Link<WarehouseOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditEntryId'
       */
      auditEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftId'
       */
      draftId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExciseTaxAmount'
       */
      exciseTaxAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductCode'
       */
      productCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionDate'
       */
      productionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityUnits'
       */
      quantityUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ManufacturingBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManufacturingBatch = {
  type: 'object',
  apiName: 'ManufacturingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManufacturingBatch',
  },
} satisfies ManufacturingBatch & { internalDoNotUseMetadata: { rid: string } } as ManufacturingBatch;
