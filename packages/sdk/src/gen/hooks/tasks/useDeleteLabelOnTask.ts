import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteLabelOnTaskMutationResponse,
	DeleteLabelOnTaskPathParams,
} from '../../types/tasks/DeleteLabelOnTask';

type DeleteLabelOnTaskClient = typeof client<
	DeleteLabelOnTaskMutationResponse,
	Error,
	never
>;
type DeleteLabelOnTask = {
	data: DeleteLabelOnTaskMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteLabelOnTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteLabelOnTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteLabelOnTaskClient>[0]>;
		return: Awaited<ReturnType<DeleteLabelOnTaskClient>>;
	};
};
/**
 * @summary Удалить метку на задаче
 * @link /api/tasks/:taskId/labels/:labelId
 */
export function useDeleteLabelOnTask(
	options: {
		mutation?: UseMutationOptions<
			DeleteLabelOnTask['response'],
			DeleteLabelOnTask['error'],
			{
				labelId: DeleteLabelOnTaskPathParams['labelId'];
				taskId: DeleteLabelOnTaskPathParams['taskId'];
			}
		>;
		client?: DeleteLabelOnTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteLabelOnTask',
	);
	return useMutation({
		mutationFn: async ({ labelId, taskId }) => {
			const res = await client<
				DeleteLabelOnTask['data'],
				DeleteLabelOnTask['error'],
				DeleteLabelOnTask['request']
			>({
				method: 'delete',
				url: `/api/tasks/${taskId}/labels/${labelId}`,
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
