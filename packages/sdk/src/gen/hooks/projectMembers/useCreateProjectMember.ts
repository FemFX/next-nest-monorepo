import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectMemberMutationRequest,
	CreateProjectMemberMutationResponse,
	CreateProjectMemberPathParams,
} from '../../types/projectMembers/CreateProjectMember';

type CreateProjectMemberClient = typeof client<
	CreateProjectMemberMutationResponse,
	Error,
	CreateProjectMemberMutationRequest
>;
type CreateProjectMember = {
	data: CreateProjectMemberMutationResponse;
	error: Error;
	request: CreateProjectMemberMutationRequest;
	pathParams: CreateProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectMemberMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectMemberClient>[0]>;
		return: Awaited<ReturnType<CreateProjectMemberClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/members
 */
export function useCreateProjectMember(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectMember['response'],
			CreateProjectMember['error'],
			{
				projectId: CreateProjectMemberPathParams['projectId'];
				data: CreateProjectMember['request'];
			}
		>;
		client?: CreateProjectMember['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectMember',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectMember['data'],
				CreateProjectMember['error'],
				CreateProjectMember['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/members`,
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
