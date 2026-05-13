import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectsMutationRequest,
	ReorderProjectsMutationResponse,
} from '../../types/projects/ReorderProjects';

type ReorderProjectsClient = typeof client<
	ReorderProjectsMutationResponse,
	Error,
	ReorderProjectsMutationRequest
>;
type ReorderProjects = {
	data: ReorderProjectsMutationResponse;
	error: Error;
	request: ReorderProjectsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectsMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectsClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectsClient>>;
	};
};
/**
 * @summary Изменить порядок
 * @link /api/projects/reorder
 */
export function useReorderProjects(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjects['response'],
			ReorderProjects['error'],
			{
				data: ReorderProjects['request'];
			}
		>;
		client?: ReorderProjects['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useReorderProjects');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderProjects['data'],
				ReorderProjects['error'],
				ReorderProjects['request']
			>({
				method: 'post',
				url: '/api/projects/reorder',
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
