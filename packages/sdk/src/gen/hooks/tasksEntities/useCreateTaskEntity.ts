import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskEntityMutationResponse,
	CreateTaskEntityPathParams,
} from '../../types/tasksEntities/CreateTaskEntity';

type CreateTaskEntityClient = typeof client<
	CreateTaskEntityMutationResponse,
	Error,
	never
>;
type CreateTaskEntity = {
	data: CreateTaskEntityMutationResponse;
	error: Error;
	request: never;
	pathParams: CreateTaskEntityPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateTaskEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskEntityClient>[0]>;
		return: Awaited<ReturnType<CreateTaskEntityClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/tasks/:taskId/relations/:entityType/:entityId
 */
export function useCreateTaskEntity(
	options: {
		mutation?: UseMutationOptions<
			CreateTaskEntity['response'],
			CreateTaskEntity['error'],
			{
				entityId: CreateTaskEntityPathParams['entityId'];
				entityType: CreateTaskEntityPathParams['entityType'];
				taskId: CreateTaskEntityPathParams['taskId'];
			}
		>;
		client?: CreateTaskEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTaskEntity',
	);
	return useMutation({
		mutationFn: async ({ entityId, entityType, taskId }) => {
			const res = await client<
				CreateTaskEntity['data'],
				CreateTaskEntity['error'],
				CreateTaskEntity['request']
			>({
				method: 'post',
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
