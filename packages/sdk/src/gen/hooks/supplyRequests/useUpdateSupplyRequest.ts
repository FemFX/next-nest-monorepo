import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateSupplyRequestMutationRequest,
	UpdateSupplyRequestMutationResponse,
	UpdateSupplyRequestPathParams,
} from '../../types/supplyRequests/UpdateSupplyRequest';

type UpdateSupplyRequestClient = typeof client<
	UpdateSupplyRequestMutationResponse,
	Error,
	UpdateSupplyRequestMutationRequest
>;
type UpdateSupplyRequest = {
	data: UpdateSupplyRequestMutationResponse;
	error: Error;
	request: UpdateSupplyRequestMutationRequest;
	pathParams: UpdateSupplyRequestPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateSupplyRequestMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateSupplyRequestClient>[0]>;
		return: Awaited<ReturnType<UpdateSupplyRequestClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/supply-requests/:id
 */
export function useUpdateSupplyRequest(
	options: {
		mutation?: UseMutationOptions<
			UpdateSupplyRequest['response'],
			UpdateSupplyRequest['error'],
			{
				id: UpdateSupplyRequestPathParams['id'];
				data?: UpdateSupplyRequest['request'];
			}
		>;
		client?: UpdateSupplyRequest['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateSupplyRequest',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateSupplyRequest['data'],
				UpdateSupplyRequest['error'],
				UpdateSupplyRequest['request']
			>({
				method: 'patch',
				url: `/api/supply-requests/${id}`,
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
