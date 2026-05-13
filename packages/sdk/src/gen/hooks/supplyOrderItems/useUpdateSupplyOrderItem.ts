import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateSupplyOrderItemMutationRequest,
	UpdateSupplyOrderItemMutationResponse,
	UpdateSupplyOrderItemPathParams,
} from '../../types/supplyOrderItems/UpdateSupplyOrderItem';

type UpdateSupplyOrderItemClient = typeof client<
	UpdateSupplyOrderItemMutationResponse,
	Error,
	UpdateSupplyOrderItemMutationRequest
>;
type UpdateSupplyOrderItem = {
	data: UpdateSupplyOrderItemMutationResponse;
	error: Error;
	request: UpdateSupplyOrderItemMutationRequest;
	pathParams: UpdateSupplyOrderItemPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateSupplyOrderItemMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateSupplyOrderItemClient>[0]>;
		return: Awaited<ReturnType<UpdateSupplyOrderItemClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/supply-order-items/:id
 */
export function useUpdateSupplyOrderItem(
	options: {
		mutation?: UseMutationOptions<
			UpdateSupplyOrderItem['response'],
			UpdateSupplyOrderItem['error'],
			{
				id: UpdateSupplyOrderItemPathParams['id'];
				data?: UpdateSupplyOrderItem['request'];
			}
		>;
		client?: UpdateSupplyOrderItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateSupplyOrderItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateSupplyOrderItem['data'],
				UpdateSupplyOrderItem['error'],
				UpdateSupplyOrderItem['request']
			>({
				method: 'patch',
				url: `/api/supply-order-items/${id}`,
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
