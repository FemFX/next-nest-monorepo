import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateChecklistItemMutationRequest,
	UpdateChecklistItemMutationResponse,
	UpdateChecklistItemPathParams,
} from '../../types/taskChecklistItems/UpdateChecklistItem';

type UpdateChecklistItemClient = typeof client<
	UpdateChecklistItemMutationResponse,
	Error,
	UpdateChecklistItemMutationRequest
>;
type UpdateChecklistItem = {
	data: UpdateChecklistItemMutationResponse;
	error: Error;
	request: UpdateChecklistItemMutationRequest;
	pathParams: UpdateChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateChecklistItemClient>[0]>;
		return: Awaited<ReturnType<UpdateChecklistItemClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/task-checklist-items/:id
 */
export function useUpdateChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			UpdateChecklistItem['response'],
			UpdateChecklistItem['error'],
			{
				id: UpdateChecklistItemPathParams['id'];
				data?: UpdateChecklistItem['request'];
			}
		>;
		client?: UpdateChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateChecklistItem['data'],
				UpdateChecklistItem['error'],
				UpdateChecklistItem['request']
			>({
				method: 'patch',
				url: `/api/task-checklist-items/${id}`,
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
