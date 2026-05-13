import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTaskMemberMutationResponse,
	DeleteTaskMemberPathParams,
} from '../../types/taskMembers/DeleteTaskMember';

type DeleteTaskMemberClient = typeof client<
	DeleteTaskMemberMutationResponse,
	Error,
	never
>;
type DeleteTaskMember = {
	data: DeleteTaskMemberMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTaskMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTaskMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTaskMemberClient>[0]>;
		return: Awaited<ReturnType<DeleteTaskMemberClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/tasks/:taskId/members/:userId
 */
export function useDeleteTaskMember(
	options: {
		mutation?: UseMutationOptions<
			DeleteTaskMember['response'],
			DeleteTaskMember['error'],
			{
				userId: DeleteTaskMemberPathParams['userId'];
				taskId: DeleteTaskMemberPathParams['taskId'];
			}
		>;
		client?: DeleteTaskMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteTaskMember',
	);
	return useMutation({
		mutationFn: async ({ userId, taskId }) => {
			const res = await client<
				DeleteTaskMember['data'],
				DeleteTaskMember['error'],
				DeleteTaskMember['request']
			>({
				method: 'delete',
				url: `/api/tasks/${taskId}/members/${userId}`,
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
