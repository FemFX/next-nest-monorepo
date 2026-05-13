import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteChecklistItemMutationResponse,
	DeleteChecklistItemPathParams,
} from '../../types/taskChecklistItems/DeleteChecklistItem';

type DeleteChecklistItemClient = typeof client<
	DeleteChecklistItemMutationResponse,
	Error,
	never
>;
type DeleteChecklistItem = {
	data: DeleteChecklistItemMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteChecklistItemClient>[0]>;
		return: Awaited<ReturnType<DeleteChecklistItemClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/task-checklist-items/:id
 */
export function useDeleteChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			DeleteChecklistItem['response'],
			DeleteChecklistItem['error'],
			{
				id: DeleteChecklistItemPathParams['id'];
			}
		>;
		client?: DeleteChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteChecklistItem['data'],
				DeleteChecklistItem['error'],
				DeleteChecklistItem['request']
			>({
				method: 'delete',
				url: `/api/task-checklist-items/${id}`,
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
