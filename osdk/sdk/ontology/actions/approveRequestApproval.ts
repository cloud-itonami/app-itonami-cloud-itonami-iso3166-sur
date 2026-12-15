import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveRequestApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeOperatorCount: {
      displayName: 'ActiveOperatorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    approvalGateEnabled: {
      displayName: 'ApprovalGateEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCompiledTimestamp: {
      displayName: 'LastCompiledTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    stateGraphVersion: {
      displayName: 'StateGraphVersion';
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
   * Resolves the :request-approval interrupt by granting or denying approval at the compliance gate.
   */
  export interface Params {
    readonly activeOperatorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly approvalGateEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly lastCompiledTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly stateGraphVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Resolves the :request-approval interrupt by granting or denying approval at the compliance gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveRequestApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveRequestApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Resolves the :request-approval interrupt by granting or denying approval at the compliance gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeOperatorCount]
 * @param {ActionParam.PrimitiveType<"boolean">} approvalGateEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCompiledTimestamp
 * @param {ActionParam.PrimitiveType<"string">} stateGraphVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveRequestApproval extends ActionDefinition<approveRequestApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRequestApproval';
    description: 'Resolves the :request-approval interrupt by granting or denying approval at the compliance gate.';
    displayName: 'Approve Interrupt Gate';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveRequestApproval.ParamsDefinition;
    rid: 'ri.action.approve-request-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-request-approval';

    signatures: approveRequestApproval.Signatures;
  };
  apiName: 'approveRequestApproval';
  type: 'action';
  unsanitizedApiName: 'approve-request-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveRequestApproval: approveRequestApproval = {
  apiName: 'approveRequestApproval',
  type: 'action',
  unsanitizedApiName: 'approve-request-approval',
  osdkMetadata: $osdkMetadata,
};
