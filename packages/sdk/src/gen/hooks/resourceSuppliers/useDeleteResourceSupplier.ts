import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteResourceSupplierMutationResponse,
	DeleteResourceSupplierPathParams,
} from '../../types/resourceSuppliers/DeleteResourceSupplier';

type DeleteResourceSupplierClient = typeof client<
	DeleteResourceSupplierMutationResponse,
	Error,
	never
>;
type DeleteResourceSupplier = {
	data: DeleteResourceSupplierMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteResourceSupplierPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteResourceSupplierMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteResourceSupplierClient>[0]>;
		return: Awaited<ReturnType<DeleteResourceSupplierClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export function useDeleteResourceSupplier(
	options: {
		mutation?: UseMutationOptions<
			DeleteResourceSupplier['response'],
			DeleteResourceSupplier['error'],
			{
				supplierId: DeleteResourceSupplierPathParams['supplierId'];
				resourceId: DeleteResourceSupplierPathParams['resourceId'];
			}
		>;
		client?: DeleteResourceSupplier['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteResourceSupplier',
	);
	return useMutation({
		mutationFn: async ({ supplierId, resourceId }) => {
			const res = await client<
				DeleteResourceSupplier['data'],
				DeleteResourceSupplier['error'],
				DeleteResourceSupplier['request']
			>({
				method: 'delete',
				url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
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
