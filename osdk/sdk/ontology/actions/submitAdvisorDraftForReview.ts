import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAdvisorDraftForReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    draftType: {
      displayName: 'DraftType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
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
    reviewOutcome: {
      displayName: 'ReviewOutcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedForReview: {
      displayName: 'SubmittedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks an advisor-generated draft as submittedForReview true, routing it to the independent tobacco manufacturing governor for approval or rejection.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftId: ActionParam.PrimitiveType<'string'>;

    readonly draftType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewOutcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an advisor-generated draft as submittedForReview true, routing it to the independent tobacco manufacturing governor for approval or rejection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAdvisorDraftForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAdvisorDraftForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an advisor-generated draft as submittedForReview true, routing it to the independent tobacco manufacturing governor for approval or rejection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftId
 * @param {ActionParam.PrimitiveType<"string">} draftType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reviewOutcome]
 * @param {ActionParam.PrimitiveType<"boolean">} [submittedForReview]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAdvisorDraftForReview extends ActionDefinition<submitAdvisorDraftForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAdvisorDraftForReview';
    description: 'Marks an advisor-generated draft as submittedForReview true, routing it to the independent tobacco manufacturing governor for approval or rejection.';
    displayName: 'Submit Advisor Draft for Review';
    modifiedEntities: {
      AdvisorDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAdvisorDraftForReview.ParamsDefinition;
    rid: 'ri.action.submit-advisor-draft-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-advisor-draft-for-review';

    signatures: submitAdvisorDraftForReview.Signatures;
  };
  apiName: 'submitAdvisorDraftForReview';
  type: 'action';
  unsanitizedApiName: 'submit-advisor-draft-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAdvisorDraftForReview: submitAdvisorDraftForReview = {
  apiName: 'submitAdvisorDraftForReview',
  type: 'action',
  unsanitizedApiName: 'submit-advisor-draft-for-review',
  osdkMetadata: $osdkMetadata,
};
