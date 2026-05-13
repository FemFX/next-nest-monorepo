import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectStageMutationRequest,
	CreateProjectStageMutationResponse,
	CreateProjectStagePathParams,
} from '../../types/projectsStages/CreateProjectStage';

type CreateProjectStageClient = typeof client<
	CreateProjectStageMutationResponse,
	Error,
	CreateProjectStageMutationRequest
>;
type CreateProjectStage = {
	data: CreateProjectStageMutationResponse;
	error: Error;
	request: CreateProjectStageMutationRequest;
	pathParams: CreateProjectStagePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectStageMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectStageClient>[0]>;
		return: Awaited<ReturnType<CreateProjectStageClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project/:projectId/stages
 */
export function useCreateProjectStage(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectStage['response'],
			CreateProjectStage['error'],
			{
				projectId: CreateProjectStagePathParams['projectId'];
				data: CreateProjectStage['request'];
			}
		>;
		client?: CreateProjectStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectStage',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectStage['data'],
				CreateProjectStage['error'],
				CreateProjectStage['request']
			>({
				method: 'post',
				url: `/api/project/${projectId}/stages`,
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
