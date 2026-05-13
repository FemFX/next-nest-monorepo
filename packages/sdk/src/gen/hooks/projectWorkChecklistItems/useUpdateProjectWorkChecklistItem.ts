import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectWorkChecklistItemMutationRequest,
	UpdateProjectWorkChecklistItemMutationResponse,
	UpdateProjectWorkChecklistItemPathParams,
} from '../../types/projectWorkChecklistItems/UpdateProjectWorkChecklistItem';

type UpdateProjectWorkChecklistItemClient = typeof client<
	UpdateProjectWorkChecklistItemMutationResponse,
	Error,
	UpdateProjectWorkChecklistItemMutationRequest
>;
type UpdateProjectWorkChecklistItem = {
	data: UpdateProjectWorkChecklistItemMutationResponse;
	error: Error;
	request: UpdateProjectWorkChecklistItemMutationRequest;
	pathParams: UpdateProjectWorkChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectWorkChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectWorkChecklistItemClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectWorkChecklistItemClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-work-checklist-items/:id
 */
export function useUpdateProjectWorkChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectWorkChecklistItem['response'],
			UpdateProjectWorkChecklistItem['error'],
			{
				id: UpdateProjectWorkChecklistItemPathParams['id'];
				data?: UpdateProjectWorkChecklistItem['request'];
			}
		>;
		client?: UpdateProjectWorkChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectWorkChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectWorkChecklistItem['data'],
				UpdateProjectWorkChecklistItem['error'],
				UpdateProjectWorkChecklistItem['request']
			>({
				method: 'patch',
				url: `/api/project-work-checklist-items/${id}`,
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
