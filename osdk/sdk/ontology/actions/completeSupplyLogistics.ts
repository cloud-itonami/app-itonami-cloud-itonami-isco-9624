import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSupplyLogistics {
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
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationZone: {
      displayName: 'DestinationZone';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logisticsId: {
      displayName: 'LogisticsId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originSiteId: {
      displayName: 'OriginSiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transportMode: {
      displayName: 'TransportMode';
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
   * Marks a supply logistics record as delivered and verified against the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationZone: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logisticsId: ActionParam.PrimitiveType<'string'>;

    readonly originSiteId: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transportMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a supply logistics record as delivered and verified against the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSupplyLogistics.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSupplyLogistics.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a supply logistics record as delivered and verified against the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} destinationZone
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logisticsId
 * @param {ActionParam.PrimitiveType<"string">} originSiteId
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"string">} [transportMode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSupplyLogistics extends ActionDefinition<completeSupplyLogistics.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSupplyLogistics';
    description: 'Marks a supply logistics record as delivered and verified against the audit ledger.';
    displayName: 'Complete Supply Logistics';
    modifiedEntities: {
      SupplyLogisticsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSupplyLogistics.ParamsDefinition;
    rid: 'ri.action.complete-supply-logistics';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-supply-logistics';

    signatures: completeSupplyLogistics.Signatures;
  };
  apiName: 'completeSupplyLogistics';
  type: 'action';
  unsanitizedApiName: 'complete-supply-logistics';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSupplyLogistics: completeSupplyLogistics = {
  apiName: 'completeSupplyLogistics',
  type: 'action',
  unsanitizedApiName: 'complete-supply-logistics',
  osdkMetadata: $osdkMetadata,
};
