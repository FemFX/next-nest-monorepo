import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateSupplyOrderMutationRequest,
	UpdateSupplyOrderMutationResponse,
	UpdateSupplyOrderPathParams,
} from '../../types/supplyOrders/UpdateSupplyOrder';

type UpdateSupplyOrderClient = typeof client<
	UpdateSupplyOrderMutationResponse,
	Error,
	UpdateSupplyOrderMutationRequest
>;
type UpdateSupplyOrder = {
	data: UpdateSupplyOrderMutationResponse;
	error: Error;
	request: UpdateSupplyOrderMutationRequest;
	pathParams: UpdateSupplyOrderPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateSupplyOrderMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateSupplyOrderClient>[0]>;
		return: Awaited<ReturnType<UpdateSupplyOrderClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/supply-orders/:id
 */
export function useUpdateSupplyOrder(
	options: {
		mutation?: UseMutationOptions<
			UpdateSupplyOrder['response'],
			UpdateSupplyOrder['error'],
			{
				id: UpdateSupplyOrderPathParams['id'];
				data?: UpdateSupplyOrder['request'];
			}
		>;
		client?: UpdateSupplyOrder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateSupplyOrder',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateSupplyOrder['data'],
				UpdateSupplyOrder['error'],
				UpdateSupplyOrder['request']
			>({
				method: 'patch',
				url: `/api/supply-orders/${id}`,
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
