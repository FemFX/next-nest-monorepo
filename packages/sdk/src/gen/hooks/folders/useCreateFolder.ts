import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFolderMutationRequest,
	CreateFolderMutationResponse,
} from '../../types/folders/CreateFolder';

type CreateFolderClient = typeof client<
	CreateFolderMutationResponse,
	Error,
	CreateFolderMutationRequest
>;
type CreateFolder = {
	data: CreateFolderMutationResponse;
	error: Error;
	request: CreateFolderMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateFolderMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFolderClient>[0]>;
		return: Awaited<ReturnType<CreateFolderClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/folders
 */
export function useCreateFolder(
	options: {
		mutation?: UseMutationOptions<
			CreateFolder['response'],
			CreateFolder['error'],
			{
				data: CreateFolder['request'];
			}
		>;
		client?: CreateFolder['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateFolder');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateFolder['data'],
				CreateFolder['error'],
				CreateFolder['request']
			>({
				method: 'post',
				url: '/api/folders',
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
