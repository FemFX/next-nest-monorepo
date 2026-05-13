import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTaskMutationResponse,
	DeleteTaskPathParams,
} from '../../types/tasks/DeleteTask';

type DeleteTaskClient = typeof client<DeleteTaskMutationResponse, Error, never>;
type DeleteTask = {
	data: DeleteTaskMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTaskClient>[0]>;
		return: Awaited<ReturnType<DeleteTaskClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/tasks/:id
 */
export function useDeleteTask(
	options: {
		mutation?: UseMutationOptions<
			DeleteTask['response'],
			DeleteTask['error'],
			{
				id: DeleteTaskPathParams['id'];
			}
		>;
		client?: DeleteTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteTask');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteTask['data'],
				DeleteTask['error'],
				DeleteTask['request']
			>({
				method: 'delete',
				url: `/api/tasks/${id}`,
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
