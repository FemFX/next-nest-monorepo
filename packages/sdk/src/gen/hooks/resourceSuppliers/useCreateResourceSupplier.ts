import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateResourceSupplierMutationRequest,
	CreateResourceSupplierMutationResponse,
	CreateResourceSupplierPathParams,
} from '../../types/resourceSuppliers/CreateResourceSupplier';

type CreateResourceSupplierClient = typeof client<
	CreateResourceSupplierMutationResponse,
	Error,
	CreateResourceSupplierMutationRequest
>;
type CreateResourceSupplier = {
	data: CreateResourceSupplierMutationResponse;
	error: Error;
	request: CreateResourceSupplierMutationRequest;
	pathParams: CreateResourceSupplierPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateResourceSupplierMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateResourceSupplierClient>[0]>;
		return: Awaited<ReturnType<CreateResourceSupplierClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/resources/:resourceId/suppliers
 */
export function useCreateResourceSupplier(
	options: {
		mutation?: UseMutationOptions<
			CreateResourceSupplier['response'],
			CreateResourceSupplier['error'],
			{
				resourceId: CreateResourceSupplierPathParams['resourceId'];
				data: CreateResourceSupplier['request'];
			}
		>;
		client?: CreateResourceSupplier['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateResourceSupplier',
	);
	return useMutation({
		mutationFn: async ({ resourceId, data }) => {
			const res = await client<
				CreateResourceSupplier['data'],
				CreateResourceSupplier['error'],
				CreateResourceSupplier['request']
			>({
				method: 'post',
				url: `/api/resources/${resourceId}/suppliers`,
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
