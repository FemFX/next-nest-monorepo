import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectWorksMutationRequest,
	ReorderProjectWorksMutationResponse,
} from '../../types/projectsWorks/ReorderProjectWorks';

type ReorderProjectWorksClient = typeof client<
	ReorderProjectWorksMutationResponse,
	Error,
	ReorderProjectWorksMutationRequest
>;
type ReorderProjectWorks = {
	data: ReorderProjectWorksMutationResponse;
	error: Error;
	request: ReorderProjectWorksMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectWorksMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectWorksClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectWorksClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/project-works/reorder/bulk
 */
export function useReorderProjectWorks(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectWorks['response'],
			ReorderProjectWorks['error'],
			{
				data: ReorderProjectWorks['request'];
			}
		>;
		client?: ReorderProjectWorks['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectWorks',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderProjectWorks['data'],
				ReorderProjectWorks['error'],
				ReorderProjectWorks['request']
			>({
				method: 'patch',
				url: '/api/project-works/reorder/bulk',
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
