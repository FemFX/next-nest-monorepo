import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteSupplyOrderMutationResponse,
	DeleteSupplyOrderPathParams,
} from '../../types/supplyOrders/DeleteSupplyOrder';

type DeleteSupplyOrderClient = typeof client<
	DeleteSupplyOrderMutationResponse,
	Error,
	never
>;
type DeleteSupplyOrder = {
	data: DeleteSupplyOrderMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteSupplyOrderPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteSupplyOrderMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteSupplyOrderClient>[0]>;
		return: Awaited<ReturnType<DeleteSupplyOrderClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/supply-orders/:id
 */
export function useDeleteSupplyOrder(
	options: {
		mutation?: UseMutationOptions<
			DeleteSupplyOrder['response'],
			DeleteSupplyOrder['error'],
			{
				id: DeleteSupplyOrderPathParams['id'];
			}
		>;
		client?: DeleteSupplyOrder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteSupplyOrder',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteSupplyOrder['data'],
				DeleteSupplyOrder['error'],
				DeleteSupplyOrder['request']
			>({
				method: 'delete',
				url: `/api/supply-orders/${id}`,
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
