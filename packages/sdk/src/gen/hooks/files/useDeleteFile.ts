import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFileMutationResponse,
	DeleteFilePathParams,
} from '../../types/files/DeleteFile';

type DeleteFileClient = typeof client<DeleteFileMutationResponse, Error, never>;
type DeleteFile = {
	data: DeleteFileMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteFilePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteFileMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFileClient>[0]>;
		return: Awaited<ReturnType<DeleteFileClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/files/:id
 */
export function useDeleteFile(
	options: {
		mutation?: UseMutationOptions<
			DeleteFile['response'],
			DeleteFile['error'],
			{
				id: DeleteFilePathParams['id'];
			}
		>;
		client?: DeleteFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteFile');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteFile['data'],
				DeleteFile['error'],
				DeleteFile['request']
			>({
				method: 'delete',
				url: `/api/files/${id}`,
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
