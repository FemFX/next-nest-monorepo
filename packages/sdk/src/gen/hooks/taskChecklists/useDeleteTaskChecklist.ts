import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTaskChecklistMutationResponse,
	DeleteTaskChecklistPathParams,
} from '../../types/taskChecklists/DeleteTaskChecklist';

type DeleteTaskChecklistClient = typeof client<
	DeleteTaskChecklistMutationResponse,
	Error,
	never
>;
type DeleteTaskChecklist = {
	data: DeleteTaskChecklistMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTaskChecklistPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTaskChecklistMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTaskChecklistClient>[0]>;
		return: Awaited<ReturnType<DeleteTaskChecklistClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/task-checklists/:id
 */
export function useDeleteTaskChecklist(
	options: {
		mutation?: UseMutationOptions<
			DeleteTaskChecklist['response'],
			DeleteTaskChecklist['error'],
			{
				id: DeleteTaskChecklistPathParams['id'];
			}
		>;
		client?: DeleteTaskChecklist['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteTaskChecklist',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteTaskChecklist['data'],
				DeleteTaskChecklist['error'],
				DeleteTaskChecklist['request']
			>({
				method: 'delete',
				url: `/api/task-checklists/${id}`,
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
