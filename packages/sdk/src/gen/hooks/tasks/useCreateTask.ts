import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskMutationRequest,
	CreateTaskMutationResponse,
} from '../../types/tasks/CreateTask';

type CreateTaskClient = typeof client<
	CreateTaskMutationResponse,
	Error,
	CreateTaskMutationRequest
>;
type CreateTask = {
	data: CreateTaskMutationResponse;
	error: Error;
	request: CreateTaskMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskClient>[0]>;
		return: Awaited<ReturnType<CreateTaskClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/tasks
 */
export function useCreateTask(
	options: {
		mutation?: UseMutationOptions<
			CreateTask['response'],
			CreateTask['error'],
			{
				data: CreateTask['request'];
			}
		>;
		client?: CreateTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateTask');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateTask['data'],
				CreateTask['error'],
				CreateTask['request']
			>({
				method: 'post',
				url: '/api/tasks',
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
