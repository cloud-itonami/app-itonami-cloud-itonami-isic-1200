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

export namespace ExciseComplianceRecord {
  export type PropertyKeys =
    | 'batchId'
    | 'complianceId'
    | 'controlledSubstanceAuditScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationRequired'
    | 'executionMode'
    | 'filingDate'
    | 'governanceStatus'
    | 'healthWarningVerified'
    | 'regulatoryJurisdiction'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredBatches: $SingleLinkAccessor<ManufacturingBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceId'
     */
    readonly complianceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ControlledSubstanceAuditScore'
     */
    readonly controlledSubstanceAuditScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscalationRequired'
     */
    readonly escalationRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingDate'
     */
    readonly filingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HealthWarningVerified'
     */
    readonly healthWarningVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryJurisdiction'
     */
    readonly regulatoryJurisdiction: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExciseComplianceRecord, ExciseComplianceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExciseComplianceRecord.Props = keyof ExciseComplianceRecord.Props,
  > = $Osdk.Instance<ExciseComplianceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExciseComplianceRecord.Props = keyof ExciseComplianceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExciseComplianceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExciseComplianceRecord';
  primaryKeyApiName: 'complianceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExciseComplianceRecord.ObjectSet;
    props: ExciseComplianceRecord.Props;
    linksType: ExciseComplianceRecord.Links;
    strictProps: ExciseComplianceRecord.StrictProps;
    requiredProps: 'complianceId';
    apiName: 'ExciseComplianceRecord';
    description: 'A regulatory compliance record tracking excise tax obligations, health-warning labeling verification, and controlled-substance audit status for a manufacturing operation.';
    displayName: 'Excise Compliance Record';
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
      coveredBatches: $ObjectMetadata.Link<ManufacturingBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceId'
       */
      complianceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlledSubstanceAuditScore'
       */
      controlledSubstanceAuditScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscalationRequired'
       */
      escalationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingDate'
       */
      filingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HealthWarningVerified'
       */
      healthWarningVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryJurisdiction'
       */
      regulatoryJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ExciseComplianceRecord';
    status: 'ACTIVE';
    titleProperty: 'complianceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExciseComplianceRecord = {
  type: 'object',
  apiName: 'ExciseComplianceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExciseComplianceRecord',
  },
} satisfies ExciseComplianceRecord & { internalDoNotUseMetadata: { rid: string } } as ExciseComplianceRecord;
