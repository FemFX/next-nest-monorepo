import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectMediaBulkMutationRequest,
	CreateProjectMediaBulkMutationResponse,
} from '../../types/projectMedia/CreateProjectMediaBulk';

type CreateProjectMediaBulkClient = typeof client<
	CreateProjectMediaBulkMutationResponse,
	Error,
	CreateProjectMediaBulkMutationRequest
>;
type CreateProjectMediaBulk = {
	data: CreateProjectMediaBulkMutationResponse;
	error: Error;
	request: CreateProjectMediaBulkMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateProjectMediaBulkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectMediaBulkClient>[0]>;
		return: Awaited<ReturnType<CreateProjectMediaBulkClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-media-files/bulk
 */
export function useCreateProjectMediaBulk(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectMediaBulk['response'],
			CreateProjectMediaBulk['error'],
			{
				data: CreateProjectMediaBulk['request'];
			}
		>;
		client?: CreateProjectMediaBulk['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectMediaBulk',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateProjectMediaBulk['data'],
				CreateProjectMediaBulk['error'],
				CreateProjectMediaBulk['request']
			>({
				method: 'post',
				url: '/api/project-media-files/bulk',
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
