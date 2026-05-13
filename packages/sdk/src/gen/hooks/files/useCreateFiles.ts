import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFilesMutationRequest,
	CreateFilesMutationResponse,
} from '../../types/files/CreateFiles';

type CreateFilesClient = typeof client<
	CreateFilesMutationResponse,
	Error,
	CreateFilesMutationRequest
>;
type CreateFiles = {
	data: CreateFilesMutationResponse;
	error: Error;
	request: CreateFilesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateFilesMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFilesClient>[0]>;
		return: Awaited<ReturnType<CreateFilesClient>>;
	};
};
/**
 * @summary Создать несколько
 * @link /api/files/bulk
 */
export function useCreateFiles(
	options: {
		mutation?: UseMutationOptions<
			CreateFiles['response'],
			CreateFiles['error'],
			{
				data: CreateFiles['request'];
			}
		>;
		client?: CreateFiles['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateFiles');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateFiles['data'],
				CreateFiles['error'],
				CreateFiles['request']
			>({
				method: 'post',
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
