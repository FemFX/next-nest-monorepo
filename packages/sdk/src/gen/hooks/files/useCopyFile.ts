import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CopyFileMutationRequest,
	CopyFileMutationResponse,
	CopyFilePathParams,
} from '../../types/files/CopyFile';

type CopyFileClient = typeof client<
	CopyFileMutationResponse,
	Error,
	CopyFileMutationRequest
>;
type CopyFile = {
	data: CopyFileMutationResponse;
	error: Error;
	request: CopyFileMutationRequest;
	pathParams: CopyFilePathParams;
	queryParams: never;
	headerParams: never;
	response: CopyFileMutationResponse;
	client: {
		parameters: Partial<Parameters<CopyFileClient>[0]>;
		return: Awaited<ReturnType<CopyFileClient>>;
	};
};
/**
 * @summary Копировать
 * @link /api/files/:id/copy
 */
export function useCopyFile(
	options: {
		mutation?: UseMutationOptions<
			CopyFile['response'],
			CopyFile['error'],
			{
				id: CopyFilePathParams['id'];
				data: CopyFile['request'];
			}
		>;
		client?: CopyFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCopyFile');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CopyFile['data'],
				CopyFile['error'],
				CopyFile['request']
			>({
				method: 'post',
				url: `/api/files/${id}/copy`,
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
