import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateManyProjectMediaFromFileMutationRequest,
	CreateManyProjectMediaFromFileMutationResponse,
} from '../../types/projectMedia/CreateManyProjectMediaFromFile';

type CreateManyProjectMediaFromFileClient = typeof client<
	CreateManyProjectMediaFromFileMutationResponse,
	Error,
	CreateManyProjectMediaFromFileMutationRequest
>;
type CreateManyProjectMediaFromFile = {
	data: CreateManyProjectMediaFromFileMutationResponse;
	error: Error;
	request: CreateManyProjectMediaFromFileMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateManyProjectMediaFromFileMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateManyProjectMediaFromFileClient>[0]>;
		return: Awaited<ReturnType<CreateManyProjectMediaFromFileClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-media-files/fromFile-bulk
 */
export function useCreateManyProjectMediaFromFile(
	options: {
		mutation?: UseMutationOptions<
			CreateManyProjectMediaFromFile['response'],
			CreateManyProjectMediaFromFile['error'],
			{
				data: CreateManyProjectMediaFromFile['request'];
			}
		>;
		client?: CreateManyProjectMediaFromFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateManyProjectMediaFromFile',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateManyProjectMediaFromFile['data'],
				CreateManyProjectMediaFromFile['error'],
				CreateManyProjectMediaFromFile['request']
			>({
				method: 'post',
				url: '/api/project-media-files/fromFile-bulk',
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
