import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillSupplyOrder {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfillable: {
      displayName: 'IsFulfillable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a supply order as fulfilled and decrements inventory for the associated chemicals or equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfillable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly orderDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a supply order as fulfilled and decrements inventory for the associated chemicals or equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a supply order as fulfilled and decrements inventory for the associated chemicals or equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfillable]
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderDate]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillSupplyOrder extends ActionDefinition<fulfillSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillSupplyOrder';
    description: 'Marks a supply order as fulfilled and decrements inventory for the associated chemicals or equipment.';
    displayName: 'Fulfill Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillSupplyOrder.ParamsDefinition;
    rid: 'ri.action.fulfill-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-supply-order';

    signatures: fulfillSupplyOrder.Signatures;
  };
  apiName: 'fulfillSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'fulfill-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillSupplyOrder: fulfillSupplyOrder = {
  apiName: 'fulfillSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'fulfill-supply-order',
  osdkMetadata: $osdkMetadata,
};
