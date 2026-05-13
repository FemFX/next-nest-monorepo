import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteLabelOnArchitecturalProjectMutationResponse,
	DeleteLabelOnArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/DeleteLabelOnArchitecturalProject';

type DeleteLabelOnArchitecturalProjectClient = typeof client<
	DeleteLabelOnArchitecturalProjectMutationResponse,
	Error,
	never
>;
type DeleteLabelOnArchitecturalProject = {
	data: DeleteLabelOnArchitecturalProjectMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteLabelOnArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteLabelOnArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteLabelOnArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<DeleteLabelOnArchitecturalProjectClient>>;
	};
};
/**
 * @summary Удалить метку на проекте
 * @link /api/architectural-projects/:projectId/labels/:labelId
 */
export function useDeleteLabelOnArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			DeleteLabelOnArchitecturalProject['response'],
			DeleteLabelOnArchitecturalProject['error'],
			{
				labelId: DeleteLabelOnArchitecturalProjectPathParams['labelId'];
				projectId: DeleteLabelOnArchitecturalProjectPathParams['projectId'];
			}
		>;
		client?: DeleteLabelOnArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteLabelOnArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ labelId, projectId }) => {
			const res = await client<
				DeleteLabelOnArchitecturalProject['data'],
				DeleteLabelOnArchitecturalProject['error'],
				DeleteLabelOnArchitecturalProject['request']
			>({
				method: 'delete',
				url: `/api/architectural-projects/${projectId}/labels/${labelId}`,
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
