import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectIssueMutationRequest,
	UpdateProjectIssueMutationResponse,
	UpdateProjectIssuePathParams,
} from '../../types/projectIssues/UpdateProjectIssue';

type UpdateProjectIssueClient = typeof client<
	UpdateProjectIssueMutationResponse,
	Error,
	UpdateProjectIssueMutationRequest
>;
type UpdateProjectIssue = {
	data: UpdateProjectIssueMutationResponse;
	error: Error;
	request: UpdateProjectIssueMutationRequest;
	pathParams: UpdateProjectIssuePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectIssueMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectIssueClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectIssueClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-issues/:id
 */
export function useUpdateProjectIssue(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectIssue['response'],
			UpdateProjectIssue['error'],
			{
				id: UpdateProjectIssuePathParams['id'];
				data?: UpdateProjectIssue['request'];
			}
		>;
		client?: UpdateProjectIssue['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectIssue',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectIssue['data'],
				UpdateProjectIssue['error'],
				UpdateProjectIssue['request']
			>({
				method: 'patch',
				url: `/api/project-issues/${id}`,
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
