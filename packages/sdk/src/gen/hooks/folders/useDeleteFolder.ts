import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFolderMutationResponse,
	DeleteFolderPathParams,
} from '../../types/folders/DeleteFolder';

type DeleteFolderClient = typeof client<
	DeleteFolderMutationResponse,
	Error,
	never
>;
type DeleteFolder = {
	data: DeleteFolderMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteFolderPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteFolderMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFolderClient>[0]>;
		return: Awaited<ReturnType<DeleteFolderClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/folders/:id
 */
export function useDeleteFolder(
	options: {
		mutation?: UseMutationOptions<
			DeleteFolder['response'],
			DeleteFolder['error'],
			{
				id: DeleteFolderPathParams['id'];
			}
		>;
		client?: DeleteFolder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteFolder');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteFolder['data'],
				DeleteFolder['error'],
				DeleteFolder['request']
			>({
				method: 'delete',
				url: `/api/folders/${id}`,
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
