import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTaskEntityMutationResponse,
	DeleteTaskEntityPathParams,
} from '../../types/tasksEntities/DeleteTaskEntity';

type DeleteTaskEntityClient = typeof client<
	DeleteTaskEntityMutationResponse,
	Error,
	never
>;
type DeleteTaskEntity = {
	data: DeleteTaskEntityMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTaskEntityPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTaskEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTaskEntityClient>[0]>;
		return: Awaited<ReturnType<DeleteTaskEntityClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/tasks/:taskId/relations/:entityType/:entityId
 */
export function useDeleteTaskEntity(
	options: {
		mutation?: UseMutationOptions<
			DeleteTaskEntity['response'],
			DeleteTaskEntity['error'],
			{
				entityId: DeleteTaskEntityPathParams['entityId'];
				entityType: DeleteTaskEntityPathParams['entityType'];
				taskId: DeleteTaskEntityPathParams['taskId'];
			}
		>;
		client?: DeleteTaskEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteTaskEntity',
	);
	return useMutation({
		mutationFn: async ({ entityId, entityType, taskId }) => {
			const res = await client<
				DeleteTaskEntity['data'],
				DeleteTaskEntity['error'],
				DeleteTaskEntity['request']
			>({
				method: 'delete',
				url: `/api/tasks/${taskId}/relations/${entityType}/${entityId}`,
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
