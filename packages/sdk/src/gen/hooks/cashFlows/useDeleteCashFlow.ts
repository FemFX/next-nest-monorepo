import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteCashFlowMutationResponse,
	DeleteCashFlowPathParams,
} from '../../types/cashFlows/DeleteCashFlow';

type DeleteCashFlowClient = typeof client<
	DeleteCashFlowMutationResponse,
	Error,
	never
>;
type DeleteCashFlow = {
	data: DeleteCashFlowMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteCashFlowPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteCashFlowMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteCashFlowClient>[0]>;
		return: Awaited<ReturnType<DeleteCashFlowClient>>;
	};
};
/**
 * @description Удаление записи о ДДС.
 * @summary Удалить
 * @link /api/cash-flows/:id
 */
export function useDeleteCashFlow(
	options: {
		mutation?: UseMutationOptions<
			DeleteCashFlow['response'],
			DeleteCashFlow['error'],
			{
				id: DeleteCashFlowPathParams['id'];
			}
		>;
		client?: DeleteCashFlow['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteCashFlow');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteCashFlow['data'],
				DeleteCashFlow['error'],
				DeleteCashFlow['request']
			>({
				method: 'delete',
				url: `/api/cash-flows/${id}`,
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
