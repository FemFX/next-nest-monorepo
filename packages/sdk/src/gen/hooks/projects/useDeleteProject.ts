import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectMutationResponse,
	DeleteProjectPathParams,
} from '../../types/projects/DeleteProject';

type DeleteProjectClient = typeof client<
	DeleteProjectMutationResponse,
	Error,
	never
>;
type DeleteProject = {
	data: DeleteProjectMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/projects/:id
 */
export function useDeleteProject(
	options: {
		mutation?: UseMutationOptions<
			DeleteProject['response'],
			DeleteProject['error'],
			{
				id: DeleteProjectPathParams['id'];
			}
		>;
		client?: DeleteProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteProject');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProject['data'],
				DeleteProject['error'],
				DeleteProject['request']
			>({
				method: 'delete',
				url: `/api/projects/${id}`,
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
