import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    isOk: {
      displayName: 'IsOk';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelinePhase: {
      displayName: 'PipelinePhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Write an immutable audit record capturing a state transition in the glasscoord actor pipeline.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOk: ActionParam.PrimitiveType<'boolean'>;

    readonly payloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelinePhase: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Write an immutable audit record capturing a state transition in the glasscoord actor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Write an immutable audit record capturing a state transition in the glasscoord actor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOk
 * @param {ActionParam.PrimitiveType<"string">} [payloadHash]
 * @param {ActionParam.PrimitiveType<"string">} pipelinePhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditEntry extends ActionDefinition<appendAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditEntry';
    description: 'Write an immutable audit record capturing a state transition in the glasscoord actor pipeline.';
    displayName: 'Append Audit Ledger Entry';
    modifiedEntities: {
      GlassAuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-entry';

    signatures: appendAuditEntry.Signatures;
  };
  apiName: 'appendAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditEntry: appendAuditEntry = {
  apiName: 'appendAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-entry',
  osdkMetadata: $osdkMetadata,
};
