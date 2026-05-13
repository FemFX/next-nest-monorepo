import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SetLabelsOnTaskMutationRequest,
	SetLabelsOnTaskMutationResponse,
	SetLabelsOnTaskPathParams,
} from '../../types/tasks/SetLabelsOnTask';

type SetLabelsOnTaskClient = typeof client<
	SetLabelsOnTaskMutationResponse,
	Error,
	SetLabelsOnTaskMutationRequest
>;
type SetLabelsOnTask = {
	data: SetLabelsOnTaskMutationResponse;
	error: Error;
	request: SetLabelsOnTaskMutationRequest;
	pathParams: SetLabelsOnTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: SetLabelsOnTaskMutationResponse;
	client: {
		parameters: Partial<Parameters<SetLabelsOnTaskClient>[0]>;
		return: Awaited<ReturnType<SetLabelsOnTaskClient>>;
	};
};
/**
 * @summary Установить метки на задаче
 * @link /api/tasks/tasks/:taskId/labels
 */
export function useSetLabelsOnTask(
	options: {
		mutation?: UseMutationOptions<
			SetLabelsOnTask['response'],
			SetLabelsOnTask['error'],
			{
				taskId: SetLabelsOnTaskPathParams['taskId'];
				data: SetLabelsOnTask['request'];
			}
		>;
		client?: SetLabelsOnTask['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useSetLabelsOnTask');
	return useMutation({
		mutationFn: async ({ taskId, data }) => {
			const res = await client<
				SetLabelsOnTask['data'],
				SetLabelsOnTask['error'],
				SetLabelsOnTask['request']
			>({
				method: 'put',
				url: `/api/tasks/tasks/${taskId}/labels`,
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
