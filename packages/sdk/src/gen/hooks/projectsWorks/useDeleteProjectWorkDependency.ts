import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectWorkDependencyMutationRequest,
	DeleteProjectWorkDependencyMutationResponse,
	DeleteProjectWorkDependencyPathParams,
} from '../../types/projectsWorks/DeleteProjectWorkDependency';

type DeleteProjectWorkDependencyClient = typeof client<
	DeleteProjectWorkDependencyMutationResponse,
	Error,
	DeleteProjectWorkDependencyMutationRequest
>;
type DeleteProjectWorkDependency = {
	data: DeleteProjectWorkDependencyMutationResponse;
	error: Error;
	request: DeleteProjectWorkDependencyMutationRequest;
	pathParams: DeleteProjectWorkDependencyPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectWorkDependencyMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectWorkDependencyClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectWorkDependencyClient>>;
	};
};
/**
 * @summary Удалить связь
 * @link /api/project-works/:id/unlink
 */
export function useDeleteProjectWorkDependency(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectWorkDependency['response'],
			DeleteProjectWorkDependency['error'],
			{
				id: DeleteProjectWorkDependencyPathParams['id'];
				data: DeleteProjectWorkDependency['request'];
			}
		>;
		client?: DeleteProjectWorkDependency['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectWorkDependency',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				DeleteProjectWorkDependency['data'],
				DeleteProjectWorkDependency['error'],
				DeleteProjectWorkDependency['request']
			>({
				method: 'delete',
				url: `/api/project-works/${id}/unlink`,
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
