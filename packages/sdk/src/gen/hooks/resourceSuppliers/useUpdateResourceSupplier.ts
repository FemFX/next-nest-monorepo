import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateResourceSupplierMutationRequest,
	UpdateResourceSupplierMutationResponse,
	UpdateResourceSupplierPathParams,
} from '../../types/resourceSuppliers/UpdateResourceSupplier';

type UpdateResourceSupplierClient = typeof client<
	UpdateResourceSupplierMutationResponse,
	Error,
	UpdateResourceSupplierMutationRequest
>;
type UpdateResourceSupplier = {
	data: UpdateResourceSupplierMutationResponse;
	error: Error;
	request: UpdateResourceSupplierMutationRequest;
	pathParams: UpdateResourceSupplierPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateResourceSupplierMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateResourceSupplierClient>[0]>;
		return: Awaited<ReturnType<UpdateResourceSupplierClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export function useUpdateResourceSupplier(
	options: {
		mutation?: UseMutationOptions<
			UpdateResourceSupplier['response'],
			UpdateResourceSupplier['error'],
			{
				supplierId: UpdateResourceSupplierPathParams['supplierId'];
				resourceId: UpdateResourceSupplierPathParams['resourceId'];
				data?: UpdateResourceSupplier['request'];
			}
		>;
		client?: UpdateResourceSupplier['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateResourceSupplier',
	);
	return useMutation({
		mutationFn: async ({ supplierId, resourceId, data }) => {
			const res = await client<
				UpdateResourceSupplier['data'],
				UpdateResourceSupplier['error'],
				UpdateResourceSupplier['request']
			>({
				method: 'patch',
				url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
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
