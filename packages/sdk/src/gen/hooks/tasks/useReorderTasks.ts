import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderTasksMutationRequest,
	ReorderTasksMutationResponse,
} from '../../types/tasks/ReorderTasks';

type ReorderTasksClient = typeof client<
	ReorderTasksMutationResponse,
	Error,
	ReorderTasksMutationRequest
>;
type ReorderTasks = {
	data: ReorderTasksMutationResponse;
	error: Error;
	request: ReorderTasksMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderTasksMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderTasksClient>[0]>;
		return: Awaited<ReturnType<ReorderTasksClient>>;
	};
};
/**
 * @summary Отсортировать
 * @link /api/tasks/reorder
 */
export function useReorderTasks(
	options: {
		mutation?: UseMutationOptions<
			ReorderTasks['response'],
			ReorderTasks['error'],
			{
				data: ReorderTasks['request'];
			}
		>;
		client?: ReorderTasks['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useReorderTasks');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderTasks['data'],
				ReorderTasks['error'],
				ReorderTasks['request']
			>({
				method: 'patch',
				url: '/api/tasks/reorder',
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
