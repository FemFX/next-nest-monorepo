import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateArchitecturalProjectMemberMutationRequest,
	CreateArchitecturalProjectMemberMutationResponse,
	CreateArchitecturalProjectMemberPathParams,
} from '../../types/architecturalProjectMembers/CreateArchitecturalProjectMember';

type CreateArchitecturalProjectMemberClient = typeof client<
	CreateArchitecturalProjectMemberMutationResponse,
	Error,
	CreateArchitecturalProjectMemberMutationRequest
>;
type CreateArchitecturalProjectMember = {
	data: CreateArchitecturalProjectMemberMutationResponse;
	error: Error;
	request: CreateArchitecturalProjectMemberMutationRequest;
	pathParams: CreateArchitecturalProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateArchitecturalProjectMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateArchitecturalProjectMemberClient>[0]>;
		return: Awaited<ReturnType<CreateArchitecturalProjectMemberClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/architectural-projects/:projectId/members
 */
export function useCreateArchitecturalProjectMember(
	options: {
		mutation?: UseMutationOptions<
			CreateArchitecturalProjectMember['response'],
			CreateArchitecturalProjectMember['error'],
			{
				projectId: CreateArchitecturalProjectMemberPathParams['projectId'];
				data: CreateArchitecturalProjectMember['request'];
			}
		>;
		client?: CreateArchitecturalProjectMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateArchitecturalProjectMember',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateArchitecturalProjectMember['data'],
				CreateArchitecturalProjectMember['error'],
				CreateArchitecturalProjectMember['request']
			>({
				method: 'post',
				url: `/api/architectural-projects/${projectId}/members`,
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
