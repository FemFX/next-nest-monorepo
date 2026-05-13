import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateSupplyRequestMutationRequest,
	CreateSupplyRequestMutationResponse,
} from '../../types/supplyRequests/CreateSupplyRequest';

type CreateSupplyRequestClient = typeof client<
	CreateSupplyRequestMutationResponse,
	Error,
	CreateSupplyRequestMutationRequest
>;
type CreateSupplyRequest = {
	data: CreateSupplyRequestMutationResponse;
	error: Error;
	request: CreateSupplyRequestMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateSupplyRequestMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateSupplyRequestClient>[0]>;
		return: Awaited<ReturnType<CreateSupplyRequestClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/supply-requests
 */
export function useCreateSupplyRequest(
	options: {
		mutation?: UseMutationOptions<
			CreateSupplyRequest['response'],
			CreateSupplyRequest['error'],
			{
				data: CreateSupplyRequest['request'];
			}
		>;
		client?: CreateSupplyRequest['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateSupplyRequest',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateSupplyRequest['data'],
				CreateSupplyRequest['error'],
				CreateSupplyRequest['request']
			>({
				method: 'post',
				url: '/api/supply-requests',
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
