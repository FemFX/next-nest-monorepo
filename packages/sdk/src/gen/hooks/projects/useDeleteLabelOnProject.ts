import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteLabelOnProjectMutationResponse,
	DeleteLabelOnProjectPathParams,
} from '../../types/projects/DeleteLabelOnProject';

type DeleteLabelOnProjectClient = typeof client<
	DeleteLabelOnProjectMutationResponse,
	Error,
	never
>;
type DeleteLabelOnProject = {
	data: DeleteLabelOnProjectMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteLabelOnProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteLabelOnProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteLabelOnProjectClient>[0]>;
		return: Awaited<ReturnType<DeleteLabelOnProjectClient>>;
	};
};
/**
 * @summary Удалить метку на проекте
 * @link /api/projects/:projectId/labels/:labelId
 */
export function useDeleteLabelOnProject(
	options: {
		mutation?: UseMutationOptions<
			DeleteLabelOnProject['response'],
			DeleteLabelOnProject['error'],
			{
				labelId: DeleteLabelOnProjectPathParams['labelId'];
				projectId: DeleteLabelOnProjectPathParams['projectId'];
			}
		>;
		client?: DeleteLabelOnProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteLabelOnProject',
	);
	return useMutation({
		mutationFn: async ({ labelId, projectId }) => {
			const res = await client<
				DeleteLabelOnProject['data'],
				DeleteLabelOnProject['error'],
				DeleteLabelOnProject['request']
			>({
				method: 'delete',
				url: `/api/projects/${projectId}/labels/${labelId}`,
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
