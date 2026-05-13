import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskMemberMutationRequest,
	CreateTaskMemberMutationResponse,
	CreateTaskMemberPathParams,
} from '../../types/taskMembers/CreateTaskMember';

type CreateTaskMemberClient = typeof client<
	CreateTaskMemberMutationResponse,
	Error,
	CreateTaskMemberMutationRequest
>;
type CreateTaskMember = {
	data: CreateTaskMemberMutationResponse;
	error: Error;
	request: CreateTaskMemberMutationRequest;
	pathParams: CreateTaskMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateTaskMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskMemberClient>[0]>;
		return: Awaited<ReturnType<CreateTaskMemberClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/tasks/:taskId/members
 */
export function useCreateTaskMember(
	options: {
		mutation?: UseMutationOptions<
			CreateTaskMember['response'],
			CreateTaskMember['error'],
			{
				taskId: CreateTaskMemberPathParams['taskId'];
				data: CreateTaskMember['request'];
			}
		>;
		client?: CreateTaskMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTaskMember',
	);
	return useMutation({
		mutationFn: async ({ taskId, data }) => {
			const res = await client<
				CreateTaskMember['data'],
				CreateTaskMember['error'],
				CreateTaskMember['request']
			>({
				method: 'post',
				url: `/api/tasks/${taskId}/members`,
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
