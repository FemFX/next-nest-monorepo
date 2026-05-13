import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTaskLabelMutationRequest,
	UpdateTaskLabelMutationResponse,
	UpdateTaskLabelPathParams,
} from '../../types/taskLabels/UpdateTaskLabel';

type UpdateTaskLabelClient = typeof client<
	UpdateTaskLabelMutationResponse,
	Error,
	UpdateTaskLabelMutationRequest
>;
type UpdateTaskLabel = {
	data: UpdateTaskLabelMutationResponse;
	error: Error;
	request: UpdateTaskLabelMutationRequest;
	pathParams: UpdateTaskLabelPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateTaskLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTaskLabelClient>[0]>;
		return: Awaited<ReturnType<UpdateTaskLabelClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/task-labels/:id
 */
export function useUpdateTaskLabel(
	options: {
		mutation?: UseMutationOptions<
			UpdateTaskLabel['response'],
			UpdateTaskLabel['error'],
			{
				id: UpdateTaskLabelPathParams['id'];
				data?: UpdateTaskLabel['request'];
			}
		>;
		client?: UpdateTaskLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useUpdateTaskLabel');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateTaskLabel['data'],
				UpdateTaskLabel['error'],
				UpdateTaskLabel['request']
			>({
				method: 'patch',
				url: `/api/task-labels/${id}`,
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
