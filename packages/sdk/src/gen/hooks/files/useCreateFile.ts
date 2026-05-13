import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFileMutationRequest,
	CreateFileMutationResponse,
} from '../../types/files/CreateFile';

type CreateFileClient = typeof client<
	CreateFileMutationResponse,
	Error,
	CreateFileMutationRequest
>;
type CreateFile = {
	data: CreateFileMutationResponse;
	error: Error;
	request: CreateFileMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateFileMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFileClient>[0]>;
		return: Awaited<ReturnType<CreateFileClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/files
 */
export function useCreateFile(
	options: {
		mutation?: UseMutationOptions<
			CreateFile['response'],
			CreateFile['error'],
			{
				data: CreateFile['request'];
			}
		>;
		client?: CreateFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateFile');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateFile['data'],
				CreateFile['error'],
				CreateFile['request']
			>({
				method: 'post',
				url: '/api/files',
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
