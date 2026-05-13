import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectWorkChecklistsMutationRequest,
	ReorderProjectWorkChecklistsMutationResponse,
} from '../../types/projectWorkChecklistItems/ReorderProjectWorkChecklists';

type ReorderProjectWorkChecklistsClient = typeof client<
	ReorderProjectWorkChecklistsMutationResponse,
	Error,
	ReorderProjectWorkChecklistsMutationRequest
>;
type ReorderProjectWorkChecklists = {
	data: ReorderProjectWorkChecklistsMutationResponse;
	error: Error;
	request: ReorderProjectWorkChecklistsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectWorkChecklistsMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectWorkChecklistsClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectWorkChecklistsClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/project-work-checklist-items/reorder/bulk
 */
export function useReorderProjectWorkChecklists(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectWorkChecklists['response'],
			ReorderProjectWorkChecklists['error'],
			{
				data: ReorderProjectWorkChecklists['request'];
			}
		>;
		client?: ReorderProjectWorkChecklists['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectWorkChecklists',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderProjectWorkChecklists['data'],
				ReorderProjectWorkChecklists['error'],
				ReorderProjectWorkChecklists['request']
			>({
				method: 'patch',
				url: '/api/project-work-checklist-items/reorder/bulk',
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
