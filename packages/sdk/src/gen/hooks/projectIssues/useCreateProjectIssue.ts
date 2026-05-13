import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectIssueMutationRequest,
	CreateProjectIssueMutationResponse,
	CreateProjectIssuePathParams,
} from '../../types/projectIssues/CreateProjectIssue';

type CreateProjectIssueClient = typeof client<
	CreateProjectIssueMutationResponse,
	Error,
	CreateProjectIssueMutationRequest
>;
type CreateProjectIssue = {
	data: CreateProjectIssueMutationResponse;
	error: Error;
	request: CreateProjectIssueMutationRequest;
	pathParams: CreateProjectIssuePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectIssueMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectIssueClient>[0]>;
		return: Awaited<ReturnType<CreateProjectIssueClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-works/:workId/issues
 */
export function useCreateProjectIssue(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectIssue['response'],
			CreateProjectIssue['error'],
			{
				workId: CreateProjectIssuePathParams['workId'];
				data: CreateProjectIssue['request'];
			}
		>;
		client?: CreateProjectIssue['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectIssue',
	);
	return useMutation({
		mutationFn: async ({ workId, data }) => {
			const res = await client<
				CreateProjectIssue['data'],
				CreateProjectIssue['error'],
				CreateProjectIssue['request']
			>({
				method: 'post',
				url: `/api/project-works/${workId}/issues`,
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
