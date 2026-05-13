import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateServiceMutationRequest,
	UpdateServiceMutationResponse,
	UpdateServicePathParams,
} from '../../types/services/UpdateService';

type UpdateServiceClient = typeof client<
	UpdateServiceMutationResponse,
	Error,
	UpdateServiceMutationRequest
>;
type UpdateService = {
	data: UpdateServiceMutationResponse;
	error: Error;
	request: UpdateServiceMutationRequest;
	pathParams: UpdateServicePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateServiceMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateServiceClient>[0]>;
		return: Awaited<ReturnType<UpdateServiceClient>>;
	};
};
/**
 * @description Обновление существующего сервиса.
 * @summary Обновить
 * @link /api/services/:id
 */
export function useUpdateService(
	options: {
		mutation?: UseMutationOptions<
			UpdateService['response'],
			UpdateService['error'],
			{
				id: UpdateServicePathParams['id'];
				data?: UpdateService['request'];
			}
		>;
		client?: UpdateService['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateService');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateService['data'],
				UpdateService['error'],
				UpdateService['request']
			>({
				method: 'patch',
				url: `/api/services/${id}`,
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
