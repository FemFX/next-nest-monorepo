import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	RejectTaskMutationRequest,
	RejectTaskMutationResponse,
	RejectTaskPathParams,
} from '../../types/tasks/RejectTask';

type RejectTaskClient = typeof client<
	RejectTaskMutationResponse,
	Error,
	RejectTaskMutationRequest
>;
type RejectTask = {
	data: RejectTaskMutationResponse;
	error: Error;
	request: RejectTaskMutationRequest;
	pathParams: RejectTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: RejectTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<RejectTaskClient>[0]>;
		return: Awaited<ReturnType<RejectTaskClient>>;
	};
};
/**
 * @summary Отклонить
 * @link /api/tasks/:id/reject
 */
export function useRejectTask(
	options: {
		mutation?: UseMutationOptions<
			RejectTask['response'],
			RejectTask['error'],
			{
				id: RejectTaskPathParams['id'];
				data: RejectTask['request'];
			}
		>;
		client?: RejectTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useRejectTask');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				RejectTask['data'],
				RejectTask['error'],
				RejectTask['request']
			>({
				method: 'post',
				url: `/api/tasks/${id}/reject`,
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
