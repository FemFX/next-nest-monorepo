import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTaskLabelMutationResponse,
	DeleteTaskLabelPathParams,
} from '../../types/taskLabels/DeleteTaskLabel';

type DeleteTaskLabelClient = typeof client<
	DeleteTaskLabelMutationResponse,
	Error,
	never
>;
type DeleteTaskLabel = {
	data: DeleteTaskLabelMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTaskLabelPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTaskLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTaskLabelClient>[0]>;
		return: Awaited<ReturnType<DeleteTaskLabelClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/task-labels/:id
 */
export function useDeleteTaskLabel(
	options: {
		mutation?: UseMutationOptions<
			DeleteTaskLabel['response'],
			DeleteTaskLabel['error'],
			{
				id: DeleteTaskLabelPathParams['id'];
			}
		>;
		client?: DeleteTaskLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useDeleteTaskLabel');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteTaskLabel['data'],
				DeleteTaskLabel['error'],
				DeleteTaskLabel['request']
			>({
				method: 'delete',
				url: `/api/task-labels/${id}`,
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
