import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectMutationRequest,
	UpdateProjectMutationResponse,
	UpdateProjectPathParams,
} from '../../types/projects/UpdateProject';

type UpdateProjectClient = typeof client<
	UpdateProjectMutationResponse,
	Error,
	UpdateProjectMutationRequest
>;
type UpdateProject = {
	data: UpdateProjectMutationResponse;
	error: Error;
	request: UpdateProjectMutationRequest;
	pathParams: UpdateProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/projects/:id
 */
export function useUpdateProject(
	options: {
		mutation?: UseMutationOptions<
			UpdateProject['response'],
			UpdateProject['error'],
			{
				id: UpdateProjectPathParams['id'];
				data?: UpdateProject['request'];
			}
		>;
		client?: UpdateProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateProject');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProject['data'],
				UpdateProject['error'],
				UpdateProject['request']
			>({
				method: 'patch',
				url: `/api/projects/${id}`,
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
