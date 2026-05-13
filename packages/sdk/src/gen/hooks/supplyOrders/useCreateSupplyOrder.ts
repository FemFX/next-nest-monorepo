import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateSupplyOrderMutationRequest,
	CreateSupplyOrderMutationResponse,
} from '../../types/supplyOrders/CreateSupplyOrder';

type CreateSupplyOrderClient = typeof client<
	CreateSupplyOrderMutationResponse,
	Error,
	CreateSupplyOrderMutationRequest
>;
type CreateSupplyOrder = {
	data: CreateSupplyOrderMutationResponse;
	error: Error;
	request: CreateSupplyOrderMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateSupplyOrderMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateSupplyOrderClient>[0]>;
		return: Awaited<ReturnType<CreateSupplyOrderClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/supply-orders
 */
export function useCreateSupplyOrder(
	options: {
		mutation?: UseMutationOptions<
			CreateSupplyOrder['response'],
			CreateSupplyOrder['error'],
			{
				data: CreateSupplyOrder['request'];
			}
		>;
		client?: CreateSupplyOrder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateSupplyOrder',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateSupplyOrder['data'],
				CreateSupplyOrder['error'],
				CreateSupplyOrder['request']
			>({
				method: 'post',
				url: '/api/supply-orders',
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
