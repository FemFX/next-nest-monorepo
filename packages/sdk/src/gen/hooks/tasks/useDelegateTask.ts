import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DelegateTaskMutationRequest,
	DelegateTaskMutationResponse,
	DelegateTaskPathParams,
} from '../../types/tasks/DelegateTask';

type DelegateTaskClient = typeof client<
	DelegateTaskMutationResponse,
	Error,
	DelegateTaskMutationRequest
>;
type DelegateTask = {
	data: DelegateTaskMutationResponse;
	error: Error;
	request: DelegateTaskMutationRequest;
	pathParams: DelegateTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: DelegateTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<DelegateTaskClient>[0]>;
		return: Awaited<ReturnType<DelegateTaskClient>>;
	};
};
/**
 * @summary Делегировать
 * @link /api/tasks/:id
 */
export function useDelegateTask(
	options: {
		mutation?: UseMutationOptions<
			DelegateTask['response'],
			DelegateTask['error'],
			{
				id: DelegateTaskPathParams['id'];
				data: DelegateTask['request'];
			}
		>;
		client?: DelegateTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDelegateTask');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				DelegateTask['data'],
				DelegateTask['error'],
				DelegateTask['request']
			>({
				method: 'post',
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
