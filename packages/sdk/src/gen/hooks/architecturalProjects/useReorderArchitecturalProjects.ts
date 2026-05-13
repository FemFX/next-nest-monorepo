import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderArchitecturalProjectsMutationRequest,
	ReorderArchitecturalProjectsMutationResponse,
} from '../../types/architecturalProjects/ReorderArchitecturalProjects';

type ReorderArchitecturalProjectsClient = typeof client<
	ReorderArchitecturalProjectsMutationResponse,
	Error,
	ReorderArchitecturalProjectsMutationRequest
>;
type ReorderArchitecturalProjects = {
	data: ReorderArchitecturalProjectsMutationResponse;
	error: Error;
	request: ReorderArchitecturalProjectsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderArchitecturalProjectsMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderArchitecturalProjectsClient>[0]>;
		return: Awaited<ReturnType<ReorderArchitecturalProjectsClient>>;
	};
};
/**
 * @summary Изменить порядок
 * @link /api/architectural-projects/reorder
 */
export function useReorderArchitecturalProjects(
	options: {
		mutation?: UseMutationOptions<
			ReorderArchitecturalProjects['response'],
			ReorderArchitecturalProjects['error'],
			{
				data: ReorderArchitecturalProjects['request'];
			}
		>;
		client?: ReorderArchitecturalProjects['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderArchitecturalProjects',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderArchitecturalProjects['data'],
				ReorderArchitecturalProjects['error'],
				ReorderArchitecturalProjects['request']
			>({
				method: 'post',
				url: '/api/architectural-projects/reorder',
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
