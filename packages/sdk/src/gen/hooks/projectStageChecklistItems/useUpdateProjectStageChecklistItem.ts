import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectStageChecklistItemMutationRequest,
	UpdateProjectStageChecklistItemMutationResponse,
	UpdateProjectStageChecklistItemPathParams,
} from '../../types/projectStageChecklistItems/UpdateProjectStageChecklistItem';

type UpdateProjectStageChecklistItemClient = typeof client<
	UpdateProjectStageChecklistItemMutationResponse,
	Error,
	UpdateProjectStageChecklistItemMutationRequest
>;
type UpdateProjectStageChecklistItem = {
	data: UpdateProjectStageChecklistItemMutationResponse;
	error: Error;
	request: UpdateProjectStageChecklistItemMutationRequest;
	pathParams: UpdateProjectStageChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectStageChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectStageChecklistItemClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectStageChecklistItemClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-stage-checklist-items/:id
 */
export function useUpdateProjectStageChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectStageChecklistItem['response'],
			UpdateProjectStageChecklistItem['error'],
			{
				id: UpdateProjectStageChecklistItemPathParams['id'];
				data?: UpdateProjectStageChecklistItem['request'];
			}
		>;
		client?: UpdateProjectStageChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectStageChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectStageChecklistItem['data'],
				UpdateProjectStageChecklistItem['error'],
				UpdateProjectStageChecklistItem['request']
			>({
				method: 'patch',
				url: `/api/project-stage-checklist-items/${id}`,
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
