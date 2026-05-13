import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectStageMutationRequest,
	UpdateProjectStageMutationResponse,
	UpdateProjectStagePathParams,
} from '../../types/projectsStages/UpdateProjectStage';

type UpdateProjectStageClient = typeof client<
	UpdateProjectStageMutationResponse,
	Error,
	UpdateProjectStageMutationRequest
>;
type UpdateProjectStage = {
	data: UpdateProjectStageMutationResponse;
	error: Error;
	request: UpdateProjectStageMutationRequest;
	pathParams: UpdateProjectStagePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectStageMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectStageClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectStageClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-stages/:id
 */
export function useUpdateProjectStage(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectStage['response'],
			UpdateProjectStage['error'],
			{
				id: UpdateProjectStagePathParams['id'];
				data?: UpdateProjectStage['request'];
			}
		>;
		client?: UpdateProjectStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectStage',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectStage['data'],
				UpdateProjectStage['error'],
				UpdateProjectStage['request']
			>({
				method: 'patch',
				url: `/api/project-stages/${id}`,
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
