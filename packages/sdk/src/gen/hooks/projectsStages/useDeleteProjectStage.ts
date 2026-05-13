import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectStageMutationResponse,
	DeleteProjectStagePathParams,
} from '../../types/projectsStages/DeleteProjectStage';

type DeleteProjectStageClient = typeof client<
	DeleteProjectStageMutationResponse,
	Error,
	never
>;
type DeleteProjectStage = {
	data: DeleteProjectStageMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectStagePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectStageMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectStageClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectStageClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-stages/:id
 */
export function useDeleteProjectStage(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectStage['response'],
			DeleteProjectStage['error'],
			{
				id: DeleteProjectStagePathParams['id'];
			}
		>;
		client?: DeleteProjectStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectStage',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectStage['data'],
				DeleteProjectStage['error'],
				DeleteProjectStage['request']
			>({
				method: 'delete',
				url: `/api/project-stages/${id}`,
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
