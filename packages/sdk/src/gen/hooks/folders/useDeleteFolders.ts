import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFoldersMutationRequest,
	DeleteFoldersMutationResponse,
} from '../../types/folders/DeleteFolders';

type DeleteFoldersClient = typeof client<
	DeleteFoldersMutationResponse,
	Error,
	DeleteFoldersMutationRequest
>;
type DeleteFolders = {
	data: DeleteFoldersMutationResponse;
	error: Error;
	request: DeleteFoldersMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: DeleteFoldersMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFoldersClient>[0]>;
		return: Awaited<ReturnType<DeleteFoldersClient>>;
	};
};
/**
 * @summary Удалить несколько
 * @link /api/folders/bulk/delete
 */
export function useDeleteFolders(
	options: {
		mutation?: UseMutationOptions<
			DeleteFolders['response'],
			DeleteFolders['error'],
			{
				data: DeleteFolders['request'];
			}
		>;
		client?: DeleteFolders['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteFolders');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				DeleteFolders['data'],
				DeleteFolders['error'],
				DeleteFolders['request']
			>({
				method: 'delete',
				url: '/api/folders/bulk/delete',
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
