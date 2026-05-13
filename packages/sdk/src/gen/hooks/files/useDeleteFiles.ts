import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFilesMutationRequest,
	DeleteFilesMutationResponse,
} from '../../types/files/DeleteFiles';

type DeleteFilesClient = typeof client<
	DeleteFilesMutationResponse,
	Error,
	DeleteFilesMutationRequest
>;
type DeleteFiles = {
	data: DeleteFilesMutationResponse;
	error: Error;
	request: DeleteFilesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: DeleteFilesMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFilesClient>[0]>;
		return: Awaited<ReturnType<DeleteFilesClient>>;
	};
};
/**
 * @summary Удалить несколько
 * @link /api/files/bulk
 */
export function useDeleteFiles(
	options: {
		mutation?: UseMutationOptions<
			DeleteFiles['response'],
			DeleteFiles['error'],
			{
				data: DeleteFiles['request'];
			}
		>;
		client?: DeleteFiles['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteFiles');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				DeleteFiles['data'],
				DeleteFiles['error'],
				DeleteFiles['request']
			>({
				method: 'delete',
				url: '/api/files/bulk',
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
