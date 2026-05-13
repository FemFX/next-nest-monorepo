import type { BulkUpdateCashFlowDto } from '../BulkUpdateCashFlowDto';
import type { CashFlowEntity } from '../CashFlowEntity';

export type UpdateCashFlows200 = CashFlowEntity[];
export type UpdateCashFlowsMutationRequest = BulkUpdateCashFlowDto;
export type UpdateCashFlowsMutationResponse = CashFlowEntity[];
export type UpdateCashFlowsMutation = {
	Response: UpdateCashFlowsMutationResponse;
	Request: UpdateCashFlowsMutationRequest;
};
