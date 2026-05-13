import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTaskMutationRequest,
	UpdateTaskMutationResponse,
	UpdateTaskPathParams,
} from '../../types/tasks/UpdateTask';

type UpdateTaskClient = typeof client<
	UpdateTaskMutationResponse,
	Error,
	UpdateTaskMutationRequest
>;
type UpdateTask = {
	data: UpdateTaskMutationResponse;
	error: Error;
	request: UpdateTaskMutationRequest;
	pathParams: UpdateTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTaskClient>[0]>;
		return: Awaited<ReturnType<UpdateTaskClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/tasks/:id
 */
export function useUpdateTask(
	options: {
		mutation?: UseMutationOptions<
			UpdateTask['response'],
			UpdateTask['error'],
			{
				id: UpdateTaskPathParams['id'];
				data?: UpdateTask['request'];
			}
		>;
		client?: UpdateTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateTask');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateTask['data'],
				UpdateTask['error'],
				UpdateTask['request']
			>({
				method: 'patch',
				url: `/api/tasks/${id}`,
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
