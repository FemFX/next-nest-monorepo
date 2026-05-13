import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTaskMembersMutationRequest,
	UpdateTaskMembersMutationResponse,
} from '../../types/taskMembers/UpdateTaskMembers';

type UpdateTaskMembersClient = typeof client<
	UpdateTaskMembersMutationResponse,
	Error,
	UpdateTaskMembersMutationRequest
>;
type UpdateTaskMembers = {
	data: UpdateTaskMembersMutationResponse;
	error: Error;
	request: UpdateTaskMembersMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: UpdateTaskMembersMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTaskMembersClient>[0]>;
		return: Awaited<ReturnType<UpdateTaskMembersClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/tasks/members/bulk
 */
export function useUpdateTaskMembers(
	options: {
		mutation?: UseMutationOptions<
			UpdateTaskMembers['response'],
			UpdateTaskMembers['error'],
			{
				data: UpdateTaskMembers['request'];
			}
		>;
		client?: UpdateTaskMembers['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateTaskMembers',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				UpdateTaskMembers['data'],
				UpdateTaskMembers['error'],
				UpdateTaskMembers['request']
			>({
				method: 'patch',
				url: '/api/tasks/members/bulk',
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
