import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFileMutationRequest,
	UpdateFileMutationResponse,
	UpdateFilePathParams,
} from '../../types/files/UpdateFile';

type UpdateFileClient = typeof client<
	UpdateFileMutationResponse,
	Error,
	UpdateFileMutationRequest
>;
type UpdateFile = {
	data: UpdateFileMutationResponse;
	error: Error;
	request: UpdateFileMutationRequest;
	pathParams: UpdateFilePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateFileMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFileClient>[0]>;
		return: Awaited<ReturnType<UpdateFileClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/files/:id
 */
export function useUpdateFile(
	options: {
		mutation?: UseMutationOptions<
			UpdateFile['response'],
			UpdateFile['error'],
			{
				id: UpdateFilePathParams['id'];
				data?: UpdateFile['request'];
			}
		>;
		client?: UpdateFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateFile');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateFile['data'],
				UpdateFile['error'],
				UpdateFile['request']
			>({
				method: 'patch',
				url: `/api/files/${id}`,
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
