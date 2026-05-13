import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteSupplyRequestMutationResponse,
	DeleteSupplyRequestPathParams,
} from '../../types/supplyRequests/DeleteSupplyRequest';

type DeleteSupplyRequestClient = typeof client<
	DeleteSupplyRequestMutationResponse,
	Error,
	never
>;
type DeleteSupplyRequest = {
	data: DeleteSupplyRequestMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteSupplyRequestPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteSupplyRequestMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteSupplyRequestClient>[0]>;
		return: Awaited<ReturnType<DeleteSupplyRequestClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/supply-requests/:id
 */
export function useDeleteSupplyRequest(
	options: {
		mutation?: UseMutationOptions<
			DeleteSupplyRequest['response'],
			DeleteSupplyRequest['error'],
			{
				id: DeleteSupplyRequestPathParams['id'];
			}
		>;
		client?: DeleteSupplyRequest['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteSupplyRequest',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteSupplyRequest['data'],
				DeleteSupplyRequest['error'],
				DeleteSupplyRequest['request']
			>({
				method: 'delete',
				url: `/api/supply-requests/${id}`,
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
