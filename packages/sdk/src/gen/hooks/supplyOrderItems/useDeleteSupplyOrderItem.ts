import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteSupplyOrderItemMutationResponse,
	DeleteSupplyOrderItemPathParams,
} from '../../types/supplyOrderItems/DeleteSupplyOrderItem';

type DeleteSupplyOrderItemClient = typeof client<
	DeleteSupplyOrderItemMutationResponse,
	Error,
	never
>;
type DeleteSupplyOrderItem = {
	data: DeleteSupplyOrderItemMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteSupplyOrderItemPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteSupplyOrderItemMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteSupplyOrderItemClient>[0]>;
		return: Awaited<ReturnType<DeleteSupplyOrderItemClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/supply-order-items/:id
 */
export function useDeleteSupplyOrderItem(
	options: {
		mutation?: UseMutationOptions<
			DeleteSupplyOrderItem['response'],
			DeleteSupplyOrderItem['error'],
			{
				id: DeleteSupplyOrderItemPathParams['id'];
			}
		>;
		client?: DeleteSupplyOrderItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteSupplyOrderItem',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteSupplyOrderItem['data'],
				DeleteSupplyOrderItem['error'],
				DeleteSupplyOrderItem['request']
			>({
				method: 'delete',
				url: `/api/supply-order-items/${id}`,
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
