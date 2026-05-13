import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectIssueMutationResponse,
	DeleteProjectIssuePathParams,
} from '../../types/projectIssues/DeleteProjectIssue';

type DeleteProjectIssueClient = typeof client<
	DeleteProjectIssueMutationResponse,
	Error,
	never
>;
type DeleteProjectIssue = {
	data: DeleteProjectIssueMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectIssuePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectIssueMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectIssueClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectIssueClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-issues/:id
 */
export function useDeleteProjectIssue(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectIssue['response'],
			DeleteProjectIssue['error'],
			{
				id: DeleteProjectIssuePathParams['id'];
			}
		>;
		client?: DeleteProjectIssue['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectIssue',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectIssue['data'],
				DeleteProjectIssue['error'],
				DeleteProjectIssue['request']
			>({
				method: 'delete',
				url: `/api/project-issues/${id}`,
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
