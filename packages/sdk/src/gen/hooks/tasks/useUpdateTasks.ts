import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTasksMutationRequest,
	UpdateTasksMutationResponse,
} from '../../types/tasks/UpdateTasks';

type UpdateTasksClient = typeof client<
	UpdateTasksMutationResponse,
	Error,
	UpdateTasksMutationRequest
>;
type UpdateTasks = {
	data: UpdateTasksMutationResponse;
	error: Error;
	request: UpdateTasksMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: UpdateTasksMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTasksClient>[0]>;
		return: Awaited<ReturnType<UpdateTasksClient>>;
	};
};
/**
 * @summary Обновить несколько
 * @link /api/tasks/bulk/update
 */
export function useUpdateTasks(
	options: {
		mutation?: UseMutationOptions<
			UpdateTasks['response'],
			UpdateTasks['error'],
			{
				data: UpdateTasks['request'];
			}
		>;
		client?: UpdateTasks['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateTasks');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				UpdateTasks['data'],
				UpdateTasks['error'],
				UpdateTasks['request']
			>({
				method: 'patch',
				url: '/api/tasks/bulk/update',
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
