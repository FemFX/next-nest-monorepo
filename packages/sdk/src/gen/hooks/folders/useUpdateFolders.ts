import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFoldersMutationRequest,
	UpdateFoldersMutationResponse,
} from '../../types/folders/UpdateFolders';

type UpdateFoldersClient = typeof client<
	UpdateFoldersMutationResponse,
	Error,
	UpdateFoldersMutationRequest
>;
type UpdateFolders = {
	data: UpdateFoldersMutationResponse;
	error: Error;
	request: UpdateFoldersMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: UpdateFoldersMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFoldersClient>[0]>;
		return: Awaited<ReturnType<UpdateFoldersClient>>;
	};
};
/**
 * @summary Обновить несколько
 * @link /api/folders/bulk
 */
export function useUpdateFolders(
	options: {
		mutation?: UseMutationOptions<
			UpdateFolders['response'],
			UpdateFolders['error'],
			{
				data: UpdateFolders['request'];
			}
		>;
		client?: UpdateFolders['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateFolders');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				UpdateFolders['data'],
				UpdateFolders['error'],
				UpdateFolders['request']
			>({
				method: 'patch',
				url: '/api/folders/bulk',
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
