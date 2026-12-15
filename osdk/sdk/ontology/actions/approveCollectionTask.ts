import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCollectionTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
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
    estimatedYield: {
      displayName: 'EstimatedYield';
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
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskType: {
      displayName: 'TaskType';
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
   * Sets governorApproved to true on a collection task after governor pipeline validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedYield?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets governorApproved to true on a collection task after governor pipeline validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCollectionTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCollectionTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets governorApproved to true on a collection task after governor pipeline validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crewId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedYield]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCollectionTask extends ActionDefinition<approveCollectionTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCollectionTask';
    description: 'Sets governorApproved to true on a collection task after governor pipeline validation.';
    displayName: 'Approve Collection Task';
    modifiedEntities: {
      CollectionTask: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCollectionTask.ParamsDefinition;
    rid: 'ri.action.approve-collection-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-collection-task';

    signatures: approveCollectionTask.Signatures;
  };
  apiName: 'approveCollectionTask';
  type: 'action';
  unsanitizedApiName: 'approve-collection-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCollectionTask: approveCollectionTask = {
  apiName: 'approveCollectionTask',
  type: 'action',
  unsanitizedApiName: 'approve-collection-task',
  osdkMetadata: $osdkMetadata,
};
