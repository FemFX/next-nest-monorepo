import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectWorkChecklistItemMutationResponse,
	DeleteProjectWorkChecklistItemPathParams,
} from '../../types/projectWorkChecklistItems/DeleteProjectWorkChecklistItem';

type DeleteProjectWorkChecklistItemClient = typeof client<
	DeleteProjectWorkChecklistItemMutationResponse,
	Error,
	never
>;
type DeleteProjectWorkChecklistItem = {
	data: DeleteProjectWorkChecklistItemMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectWorkChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectWorkChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectWorkChecklistItemClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectWorkChecklistItemClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-work-checklist-items/:id
 */
export function useDeleteProjectWorkChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectWorkChecklistItem['response'],
			DeleteProjectWorkChecklistItem['error'],
			{
				id: DeleteProjectWorkChecklistItemPathParams['id'];
			}
		>;
		client?: DeleteProjectWorkChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectWorkChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectWorkChecklistItem['data'],
				DeleteProjectWorkChecklistItem['error'],
				DeleteProjectWorkChecklistItem['request']
			>({
				method: 'delete',
				url: `/api/project-work-checklist-items/${id}`,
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
