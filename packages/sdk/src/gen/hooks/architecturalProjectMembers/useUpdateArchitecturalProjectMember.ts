import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateArchitecturalProjectMemberMutationRequest,
	UpdateArchitecturalProjectMemberMutationResponse,
	UpdateArchitecturalProjectMemberPathParams,
} from '../../types/architecturalProjectMembers/UpdateArchitecturalProjectMember';

type UpdateArchitecturalProjectMemberClient = typeof client<
	UpdateArchitecturalProjectMemberMutationResponse,
	Error,
	UpdateArchitecturalProjectMemberMutationRequest
>;
type UpdateArchitecturalProjectMember = {
	data: UpdateArchitecturalProjectMemberMutationResponse;
	error: Error;
	request: UpdateArchitecturalProjectMemberMutationRequest;
	pathParams: UpdateArchitecturalProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateArchitecturalProjectMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateArchitecturalProjectMemberClient>[0]>;
		return: Awaited<ReturnType<UpdateArchitecturalProjectMemberClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export function useUpdateArchitecturalProjectMember(
	options: {
		mutation?: UseMutationOptions<
			UpdateArchitecturalProjectMember['response'],
			UpdateArchitecturalProjectMember['error'],
			{
				userId: UpdateArchitecturalProjectMemberPathParams['userId'];
				projectId: UpdateArchitecturalProjectMemberPathParams['projectId'];
				data?: UpdateArchitecturalProjectMember['request'];
			}
		>;
		client?: UpdateArchitecturalProjectMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateArchitecturalProjectMember',
	);
	return useMutation({
		mutationFn: async ({ userId, projectId, data }) => {
			const res = await client<
				UpdateArchitecturalProjectMember['data'],
				UpdateArchitecturalProjectMember['error'],
				UpdateArchitecturalProjectMember['request']
			>({
				method: 'patch',
				url: `/api/architectural-projects/${projectId}/members/${userId}`,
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
