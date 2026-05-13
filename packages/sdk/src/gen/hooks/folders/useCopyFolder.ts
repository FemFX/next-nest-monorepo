import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CopyFolderMutationRequest,
	CopyFolderMutationResponse,
	CopyFolderPathParams,
} from '../../types/folders/CopyFolder';

type CopyFolderClient = typeof client<
	CopyFolderMutationResponse,
	Error,
	CopyFolderMutationRequest
>;
type CopyFolder = {
	data: CopyFolderMutationResponse;
	error: Error;
	request: CopyFolderMutationRequest;
	pathParams: CopyFolderPathParams;
	queryParams: never;
	headerParams: never;
	response: CopyFolderMutationResponse;
	client: {
		parameters: Partial<Parameters<CopyFolderClient>[0]>;
		return: Awaited<ReturnType<CopyFolderClient>>;
	};
};
/**
 * @summary Копировать
 * @link /api/folders/:id/copy
 */
export function useCopyFolder(
	options: {
		mutation?: UseMutationOptions<
			CopyFolder['response'],
			CopyFolder['error'],
			{
				id: CopyFolderPathParams['id'];
				data: CopyFolder['request'];
			}
		>;
		client?: CopyFolder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCopyFolder');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CopyFolder['data'],
				CopyFolder['error'],
				CopyFolder['request']
			>({
				method: 'post',
				url: `/api/folders/${id}/copy`,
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
