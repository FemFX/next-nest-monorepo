import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFilesMutationRequest,
	UpdateFilesMutationResponse,
} from '../../types/files/UpdateFiles';

type UpdateFilesClient = typeof client<
	UpdateFilesMutationResponse,
	Error,
	UpdateFilesMutationRequest
>;
type UpdateFiles = {
	data: UpdateFilesMutationResponse;
	error: Error;
	request: UpdateFilesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: UpdateFilesMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFilesClient>[0]>;
		return: Awaited<ReturnType<UpdateFilesClient>>;
	};
};
/**
 * @summary Обновить несколько
 * @link /api/files/bulk
 */
export function useUpdateFiles(
	options: {
		mutation?: UseMutationOptions<
			UpdateFiles['response'],
			UpdateFiles['error'],
			{
				data: UpdateFiles['request'];
			}
		>;
		client?: UpdateFiles['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateFiles');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				UpdateFiles['data'],
				UpdateFiles['error'],
				UpdateFiles['request']
			>({
				method: 'patch',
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
