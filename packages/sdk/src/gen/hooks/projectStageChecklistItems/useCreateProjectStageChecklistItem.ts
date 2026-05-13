import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectStageChecklistItemMutationRequest,
	CreateProjectStageChecklistItemMutationResponse,
	CreateProjectStageChecklistItemPathParams,
} from '../../types/projectStageChecklistItems/CreateProjectStageChecklistItem';

type CreateProjectStageChecklistItemClient = typeof client<
	CreateProjectStageChecklistItemMutationResponse,
	Error,
	CreateProjectStageChecklistItemMutationRequest
>;
type CreateProjectStageChecklistItem = {
	data: CreateProjectStageChecklistItemMutationResponse;
	error: Error;
	request: CreateProjectStageChecklistItemMutationRequest;
	pathParams: CreateProjectStageChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectStageChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectStageChecklistItemClient>[0]>;
		return: Awaited<ReturnType<CreateProjectStageChecklistItemClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-stages/:stageId/checklist-items
 */
export function useCreateProjectStageChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectStageChecklistItem['response'],
			CreateProjectStageChecklistItem['error'],
			{
				stageId: CreateProjectStageChecklistItemPathParams['stageId'];
				data: CreateProjectStageChecklistItem['request'];
			}
		>;
		client?: CreateProjectStageChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectStageChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ stageId, data }) => {
			const res = await client<
				CreateProjectStageChecklistItem['data'],
				CreateProjectStageChecklistItem['error'],
				CreateProjectStageChecklistItem['request']
			>({
				method: 'post',
				url: `/api/project-stages/${stageId}/checklist-items`,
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
