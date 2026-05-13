import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateSupplyOrderItemMutationRequest,
	CreateSupplyOrderItemMutationResponse,
	CreateSupplyOrderItemPathParams,
} from '../../types/supplyOrderItems/CreateSupplyOrderItem';

type CreateSupplyOrderItemClient = typeof client<
	CreateSupplyOrderItemMutationResponse,
	Error,
	CreateSupplyOrderItemMutationRequest
>;
type CreateSupplyOrderItem = {
	data: CreateSupplyOrderItemMutationResponse;
	error: Error;
	request: CreateSupplyOrderItemMutationRequest;
	pathParams: CreateSupplyOrderItemPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateSupplyOrderItemMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateSupplyOrderItemClient>[0]>;
		return: Awaited<ReturnType<CreateSupplyOrderItemClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/supply-orders/:id/items
 */
export function useCreateSupplyOrderItem(
	options: {
		mutation?: UseMutationOptions<
			CreateSupplyOrderItem['response'],
			CreateSupplyOrderItem['error'],
			{
				id: CreateSupplyOrderItemPathParams['id'];
				data: CreateSupplyOrderItem['request'];
			}
		>;
		client?: CreateSupplyOrderItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateSupplyOrderItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CreateSupplyOrderItem['data'],
				CreateSupplyOrderItem['error'],
				CreateSupplyOrderItem['request']
			>({
				method: 'post',
				url: `/api/supply-orders/${id}/items`,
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
