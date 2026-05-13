import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskLabelMutationRequest,
	CreateTaskLabelMutationResponse,
} from '../../types/taskLabels/CreateTaskLabel';

type CreateTaskLabelClient = typeof client<
	CreateTaskLabelMutationResponse,
	Error,
	CreateTaskLabelMutationRequest
>;
type CreateTaskLabel = {
	data: CreateTaskLabelMutationResponse;
	error: Error;
	request: CreateTaskLabelMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateTaskLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskLabelClient>[0]>;
		return: Awaited<ReturnType<CreateTaskLabelClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/task-labels
 */
export function useCreateTaskLabel(
	options: {
		mutation?: UseMutationOptions<
			CreateTaskLabel['response'],
			CreateTaskLabel['error'],
			{
				data: CreateTaskLabel['request'];
			}
		>;
		client?: CreateTaskLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useCreateTaskLabel');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateTaskLabel['data'],
				CreateTaskLabel['error'],
				CreateTaskLabel['request']
			>({
				method: 'post',
				url: '/api/task-labels',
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
