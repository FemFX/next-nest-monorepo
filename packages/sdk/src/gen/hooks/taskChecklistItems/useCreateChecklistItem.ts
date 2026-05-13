import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateChecklistItemMutationRequest,
	CreateChecklistItemMutationResponse,
	CreateChecklistItemPathParams,
} from '../../types/taskChecklistItems/CreateChecklistItem';

type CreateChecklistItemClient = typeof client<
	CreateChecklistItemMutationResponse,
	Error,
	CreateChecklistItemMutationRequest
>;
type CreateChecklistItem = {
	data: CreateChecklistItemMutationResponse;
	error: Error;
	request: CreateChecklistItemMutationRequest;
	pathParams: CreateChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateChecklistItemClient>[0]>;
		return: Awaited<ReturnType<CreateChecklistItemClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/task-checklists/:checklistId/items
 */
export function useCreateChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			CreateChecklistItem['response'],
			CreateChecklistItem['error'],
			{
				checklistId: CreateChecklistItemPathParams['checklistId'];
				data: CreateChecklistItem['request'];
			}
		>;
		client?: CreateChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ checklistId, data }) => {
			const res = await client<
				CreateChecklistItem['data'],
				CreateChecklistItem['error'],
				CreateChecklistItem['request']
			>({
				method: 'post',
				url: `/api/task-checklists/${checklistId}/items`,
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
