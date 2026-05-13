import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTaskMemberMutationRequest,
	UpdateTaskMemberMutationResponse,
	UpdateTaskMemberPathParams,
} from '../../types/taskMembers/UpdateTaskMember';

type UpdateTaskMemberClient = typeof client<
	UpdateTaskMemberMutationResponse,
	Error,
	UpdateTaskMemberMutationRequest
>;
type UpdateTaskMember = {
	data: UpdateTaskMemberMutationResponse;
	error: Error;
	request: UpdateTaskMemberMutationRequest;
	pathParams: UpdateTaskMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateTaskMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTaskMemberClient>[0]>;
		return: Awaited<ReturnType<UpdateTaskMemberClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/tasks/:taskId/members/:userId
 */
export function useUpdateTaskMember(
	options: {
		mutation?: UseMutationOptions<
			UpdateTaskMember['response'],
			UpdateTaskMember['error'],
			{
				userId: UpdateTaskMemberPathParams['userId'];
				taskId: UpdateTaskMemberPathParams['taskId'];
				data?: UpdateTaskMember['request'];
			}
		>;
		client?: UpdateTaskMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateTaskMember',
	);
	return useMutation({
		mutationFn: async ({ userId, taskId, data }) => {
			const res = await client<
				UpdateTaskMember['data'],
				UpdateTaskMember['error'],
				UpdateTaskMember['request']
			>({
				method: 'patch',
				url: `/api/tasks/${taskId}/members/${userId}`,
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
