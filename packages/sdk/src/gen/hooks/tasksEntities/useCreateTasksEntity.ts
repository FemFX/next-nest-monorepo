import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTasksEntityMutationRequest,
	CreateTasksEntityMutationResponse,
} from '../../types/tasksEntities/CreateTasksEntity';

type CreateTasksEntityClient = typeof client<
	CreateTasksEntityMutationResponse,
	Error,
	CreateTasksEntityMutationRequest
>;
type CreateTasksEntity = {
	data: CreateTasksEntityMutationResponse;
	error: Error;
	request: CreateTasksEntityMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateTasksEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTasksEntityClient>[0]>;
		return: Awaited<ReturnType<CreateTasksEntityClient>>;
	};
};
/**
 * @summary Создать несколько
 * @link /api/task-relations/bulk
 */
export function useCreateTasksEntity(
	options: {
		mutation?: UseMutationOptions<
			CreateTasksEntity['response'],
			CreateTasksEntity['error'],
			{
				data: CreateTasksEntity['request'];
			}
		>;
		client?: CreateTasksEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTasksEntity',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateTasksEntity['data'],
				CreateTasksEntity['error'],
				CreateTasksEntity['request']
			>({
				method: 'post',
				url: '/api/task-relations/bulk',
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
