import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCashFlowMutationRequest,
	UpdateCashFlowMutationResponse,
	UpdateCashFlowPathParams,
} from '../../types/cashFlows/UpdateCashFlow';

type UpdateCashFlowClient = typeof client<
	UpdateCashFlowMutationResponse,
	Error,
	UpdateCashFlowMutationRequest
>;
type UpdateCashFlow = {
	data: UpdateCashFlowMutationResponse;
	error: Error;
	request: UpdateCashFlowMutationRequest;
	pathParams: UpdateCashFlowPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateCashFlowMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCashFlowClient>[0]>;
		return: Awaited<ReturnType<UpdateCashFlowClient>>;
	};
};
/**
 * @description Обновление существующей записи о ДДС.
 * @summary Обновить
 * @link /api/cash-flows/:id
 */
export function useUpdateCashFlow(
	options: {
		mutation?: UseMutationOptions<
			UpdateCashFlow['response'],
			UpdateCashFlow['error'],
			{
				id: UpdateCashFlowPathParams['id'];
				data?: UpdateCashFlow['request'];
			}
		>;
		client?: UpdateCashFlow['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateCashFlow');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateCashFlow['data'],
				UpdateCashFlow['error'],
				UpdateCashFlow['request']
			>({
				method: 'patch',
				url: `/api/cash-flows/${id}`,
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
