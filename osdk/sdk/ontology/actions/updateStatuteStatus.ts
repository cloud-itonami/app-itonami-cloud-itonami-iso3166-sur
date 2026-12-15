import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateStatuteStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    publicationNumber: {
      displayName: 'PublicationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteId: {
      displayName: 'StatuteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteName: {
      displayName: 'StatuteName';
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
   * Updates whether a statute or decree is currently in force based on official publications.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly publicationNumber: ActionParam.PrimitiveType<'string'>;

    readonly statuteId: ActionParam.PrimitiveType<'string'>;

    readonly statuteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates whether a statute or decree is currently in force based on official publications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateStatuteStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateStatuteStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates whether a statute or decree is currently in force based on official publications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [factId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} publicationNumber
 * @param {ActionParam.PrimitiveType<"string">} statuteId
 * @param {ActionParam.PrimitiveType<"string">} statuteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateStatuteStatus extends ActionDefinition<updateStatuteStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateStatuteStatus';
    description: 'Updates whether a statute or decree is currently in force based on official publications.';
    displayName: 'Update Statute In-Force Status';
    modifiedEntities: {
      StatuteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateStatuteStatus.ParamsDefinition;
    rid: 'ri.action.update-statute-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-statute-status';

    signatures: updateStatuteStatus.Signatures;
  };
  apiName: 'updateStatuteStatus';
  type: 'action';
  unsanitizedApiName: 'update-statute-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateStatuteStatus: updateStatuteStatus = {
  apiName: 'updateStatuteStatus',
  type: 'action',
  unsanitizedApiName: 'update-statute-status',
  osdkMetadata: $osdkMetadata,
};
