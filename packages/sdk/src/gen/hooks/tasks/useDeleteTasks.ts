import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTasksMutationRequest,
	DeleteTasksMutationResponse,
} from '../../types/tasks/DeleteTasks';

type DeleteTasksClient = typeof client<
	DeleteTasksMutationResponse,
	Error,
	DeleteTasksMutationRequest
>;
type DeleteTasks = {
	data: DeleteTasksMutationResponse;
	error: Error;
	request: DeleteTasksMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: DeleteTasksMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTasksClient>[0]>;
		return: Awaited<ReturnType<DeleteTasksClient>>;
	};
};
/**
 * @summary Удалить несколько
 * @link /api/tasks/bulk
 */
export function useDeleteTasks(
	options: {
		mutation?: UseMutationOptions<
			DeleteTasks['response'],
			DeleteTasks['error'],
			{
				data: DeleteTasks['request'];
			}
		>;
		client?: DeleteTasks['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteTasks');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				DeleteTasks['data'],
				DeleteTasks['error'],
				DeleteTasks['request']
			>({
				method: 'delete',
				url: '/api/tasks/bulk',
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
