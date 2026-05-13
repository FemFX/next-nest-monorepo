import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskChecklistMutationRequest,
	CreateTaskChecklistMutationResponse,
	CreateTaskChecklistPathParams,
} from '../../types/taskChecklists/CreateTaskChecklist';

type CreateTaskChecklistClient = typeof client<
	CreateTaskChecklistMutationResponse,
	Error,
	CreateTaskChecklistMutationRequest
>;
type CreateTaskChecklist = {
	data: CreateTaskChecklistMutationResponse;
	error: Error;
	request: CreateTaskChecklistMutationRequest;
	pathParams: CreateTaskChecklistPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateTaskChecklistMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskChecklistClient>[0]>;
		return: Awaited<ReturnType<CreateTaskChecklistClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/tasks/:id/checklists
 */
export function useCreateTaskChecklist(
	options: {
		mutation?: UseMutationOptions<
			CreateTaskChecklist['response'],
			CreateTaskChecklist['error'],
			{
				id: CreateTaskChecklistPathParams['id'];
				data: CreateTaskChecklist['request'];
			}
		>;
		client?: CreateTaskChecklist['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTaskChecklist',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CreateTaskChecklist['data'],
				CreateTaskChecklist['error'],
				CreateTaskChecklist['request']
			>({
				method: 'post',
				url: `/api/tasks/${id}/checklists`,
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
