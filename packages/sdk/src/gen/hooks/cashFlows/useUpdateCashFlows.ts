import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCashFlowsMutationRequest,
	UpdateCashFlowsMutationResponse,
} from '../../types/cashFlows/UpdateCashFlows';

type UpdateCashFlowsClient = typeof client<
	UpdateCashFlowsMutationResponse,
	Error,
	UpdateCashFlowsMutationRequest
>;
type UpdateCashFlows = {
	data: UpdateCashFlowsMutationResponse;
	error: Error;
	request: UpdateCashFlowsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: UpdateCashFlowsMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCashFlowsClient>[0]>;
		return: Awaited<ReturnType<UpdateCashFlowsClient>>;
	};
};
/**
 * @description Обновление существующих записей о ДДС.
 * @summary Обновить несколько
 * @link /api/cash-flows/bulk
 */
export function useUpdateCashFlows(
	options: {
		mutation?: UseMutationOptions<
			UpdateCashFlows['response'],
			UpdateCashFlows['error'],
			{
				data: UpdateCashFlows['request'];
			}
		>;
		client?: UpdateCashFlows['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useUpdateCashFlows');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				UpdateCashFlows['data'],
				UpdateCashFlows['error'],
				UpdateCashFlows['request']
			>({
				method: 'patch',
				url: '/api/cash-flows/bulk',
				data,
				...clientOptions,
			});
			return res.data;
		},
		...mutationOptions,
		onSuccess: async (...args) => {
			const [argData, ...argsRest] = args;
			if (invalidationOnSuccess)
				await invalidationOnSuccess(argData, ...argsRest);
			if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args);
		},
	});
}
