import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteServiceMutationResponse,
	DeleteServicePathParams,
} from '../../types/services/DeleteService';

type DeleteServiceClient = typeof client<
	DeleteServiceMutationResponse,
	Error,
	never
>;
type DeleteService = {
	data: DeleteServiceMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteServicePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteServiceMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteServiceClient>[0]>;
		return: Awaited<ReturnType<DeleteServiceClient>>;
	};
};
/**
 * @description Удаление сервиса.
 * @summary Удалить
 * @link /api/services/:id
 */
export function useDeleteService(
	options: {
		mutation?: UseMutationOptions<
			DeleteService['response'],
			DeleteService['error'],
			{
				id: DeleteServicePathParams['id'];
			}
		>;
		client?: DeleteService['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteService');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteService['data'],
				DeleteService['error'],
				DeleteService['request']
			>({
				method: 'delete',
				url: `/api/services/${id}`,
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
