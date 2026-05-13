import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFolderMutationRequest,
	UpdateFolderMutationResponse,
	UpdateFolderPathParams,
} from '../../types/folders/UpdateFolder';

type UpdateFolderClient = typeof client<
	UpdateFolderMutationResponse,
	Error,
	UpdateFolderMutationRequest
>;
type UpdateFolder = {
	data: UpdateFolderMutationResponse;
	error: Error;
	request: UpdateFolderMutationRequest;
	pathParams: UpdateFolderPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateFolderMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFolderClient>[0]>;
		return: Awaited<ReturnType<UpdateFolderClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/folders/:id
 */
export function useUpdateFolder(
	options: {
		mutation?: UseMutationOptions<
			UpdateFolder['response'],
			UpdateFolder['error'],
			{
				id: UpdateFolderPathParams['id'];
				data?: UpdateFolder['request'];
			}
		>;
		client?: UpdateFolder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateFolder');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateFolder['data'],
				UpdateFolder['error'],
				UpdateFolder['request']
			>({
				method: 'patch',
				url: `/api/folders/${id}`,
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
