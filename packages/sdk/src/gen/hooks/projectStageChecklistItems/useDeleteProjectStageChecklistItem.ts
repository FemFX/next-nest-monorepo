import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectStageChecklistItemMutationResponse,
	DeleteProjectStageChecklistItemPathParams,
} from '../../types/projectStageChecklistItems/DeleteProjectStageChecklistItem';

type DeleteProjectStageChecklistItemClient = typeof client<
	DeleteProjectStageChecklistItemMutationResponse,
	Error,
	never
>;
type DeleteProjectStageChecklistItem = {
	data: DeleteProjectStageChecklistItemMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectStageChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectStageChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectStageChecklistItemClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectStageChecklistItemClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-stage-checklist-items/:id
 */
export function useDeleteProjectStageChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectStageChecklistItem['response'],
			DeleteProjectStageChecklistItem['error'],
			{
				id: DeleteProjectStageChecklistItemPathParams['id'];
			}
		>;
		client?: DeleteProjectStageChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectStageChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectStageChecklistItem['data'],
				DeleteProjectStageChecklistItem['error'],
				DeleteProjectStageChecklistItem['request']
			>({
				method: 'delete',
				url: `/api/project-stage-checklist-items/${id}`,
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
