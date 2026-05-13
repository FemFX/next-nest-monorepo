import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectStageChecklistsMutationRequest,
	ReorderProjectStageChecklistsMutationResponse,
} from '../../types/projectStageChecklistItems/ReorderProjectStageChecklists';

type ReorderProjectStageChecklistsClient = typeof client<
	ReorderProjectStageChecklistsMutationResponse,
	Error,
	ReorderProjectStageChecklistsMutationRequest
>;
type ReorderProjectStageChecklists = {
	data: ReorderProjectStageChecklistsMutationResponse;
	error: Error;
	request: ReorderProjectStageChecklistsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectStageChecklistsMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectStageChecklistsClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectStageChecklistsClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/project-stage-checklist-items/reorder/bulk
 */
export function useReorderProjectStageChecklists(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectStageChecklists['response'],
			ReorderProjectStageChecklists['error'],
			{
				data: ReorderProjectStageChecklists['request'];
			}
		>;
		client?: ReorderProjectStageChecklists['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectStageChecklists',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderProjectStageChecklists['data'],
				ReorderProjectStageChecklists['error'],
				ReorderProjectStageChecklists['request']
			>({
				method: 'patch',
				url: '/api/project-stage-checklist-items/reorder/bulk',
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
