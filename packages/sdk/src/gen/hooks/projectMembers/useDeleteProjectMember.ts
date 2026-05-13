import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectMemberMutationResponse,
	DeleteProjectMemberPathParams,
} from '../../types/projectMembers/DeleteProjectMember';

type DeleteProjectMemberClient = typeof client<
	DeleteProjectMemberMutationResponse,
	Error,
	never
>;
type DeleteProjectMember = {
	data: DeleteProjectMemberMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectMemberClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectMemberClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/projects/:projectId/members/:userId
 */
export function useDeleteProjectMember(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectMember['response'],
			DeleteProjectMember['error'],
			{
				userId: DeleteProjectMemberPathParams['userId'];
				projectId: DeleteProjectMemberPathParams['projectId'];
			}
		>;
		client?: DeleteProjectMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectMember',
	);
	return useMutation({
		mutationFn: async ({ userId, projectId }) => {
			const res = await client<
				DeleteProjectMember['data'],
				DeleteProjectMember['error'],
				DeleteProjectMember['request']
			>({
				method: 'delete',
				url: `/api/projects/${projectId}/members/${userId}`,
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
