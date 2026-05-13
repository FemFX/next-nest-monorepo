import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTaskChecklistMutationRequest,
	UpdateTaskChecklistMutationResponse,
	UpdateTaskChecklistPathParams,
} from '../../types/taskChecklists/UpdateTaskChecklist';

type UpdateTaskChecklistClient = typeof client<
	UpdateTaskChecklistMutationResponse,
	Error,
	UpdateTaskChecklistMutationRequest
>;
type UpdateTaskChecklist = {
	data: UpdateTaskChecklistMutationResponse;
	error: Error;
	request: UpdateTaskChecklistMutationRequest;
	pathParams: UpdateTaskChecklistPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateTaskChecklistMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTaskChecklistClient>[0]>;
		return: Awaited<ReturnType<UpdateTaskChecklistClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/task-checklists/:id
 */
export function useUpdateTaskChecklist(
	options: {
		mutation?: UseMutationOptions<
			UpdateTaskChecklist['response'],
			UpdateTaskChecklist['error'],
			{
				id: UpdateTaskChecklistPathParams['id'];
				data?: UpdateTaskChecklist['request'];
			}
		>;
		client?: UpdateTaskChecklist['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateTaskChecklist',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateTaskChecklist['data'],
				UpdateTaskChecklist['error'],
				UpdateTaskChecklist['request']
			>({
				method: 'patch',
				url: `/api/task-checklists/${id}`,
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
