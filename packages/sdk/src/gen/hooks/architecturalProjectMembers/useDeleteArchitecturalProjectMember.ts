import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteArchitecturalProjectMemberMutationResponse,
	DeleteArchitecturalProjectMemberPathParams,
} from '../../types/architecturalProjectMembers/DeleteArchitecturalProjectMember';

type DeleteArchitecturalProjectMemberClient = typeof client<
	DeleteArchitecturalProjectMemberMutationResponse,
	Error,
	never
>;
type DeleteArchitecturalProjectMember = {
	data: DeleteArchitecturalProjectMemberMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteArchitecturalProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteArchitecturalProjectMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteArchitecturalProjectMemberClient>[0]>;
		return: Awaited<ReturnType<DeleteArchitecturalProjectMemberClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export function useDeleteArchitecturalProjectMember(
	options: {
		mutation?: UseMutationOptions<
			DeleteArchitecturalProjectMember['response'],
			DeleteArchitecturalProjectMember['error'],
			{
				userId: DeleteArchitecturalProjectMemberPathParams['userId'];
				projectId: DeleteArchitecturalProjectMemberPathParams['projectId'];
			}
		>;
		client?: DeleteArchitecturalProjectMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteArchitecturalProjectMember',
	);
	return useMutation({
		mutationFn: async ({ userId, projectId }) => {
			const res = await client<
				DeleteArchitecturalProjectMember['data'],
				DeleteArchitecturalProjectMember['error'],
				DeleteArchitecturalProjectMember['request']
			>({
				method: 'delete',
				url: `/api/architectural-projects/${projectId}/members/${userId}`,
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
