import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectSpecificationSectionsMutationRequest,
	ReorderProjectSpecificationSectionsMutationResponse,
	ReorderProjectSpecificationSectionsPathParams,
} from '../../types/projectSpecificationSections/ReorderProjectSpecificationSections';

type ReorderProjectSpecificationSectionsClient = typeof client<
	ReorderProjectSpecificationSectionsMutationResponse,
	Error,
	ReorderProjectSpecificationSectionsMutationRequest
>;
type ReorderProjectSpecificationSections = {
	data: ReorderProjectSpecificationSectionsMutationResponse;
	error: Error;
	request: ReorderProjectSpecificationSectionsMutationRequest;
	pathParams: ReorderProjectSpecificationSectionsPathParams;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectSpecificationSectionsMutationResponse;
	client: {
		parameters: Partial<
			Parameters<ReorderProjectSpecificationSectionsClient>[0]
		>;
		return: Awaited<ReturnType<ReorderProjectSpecificationSectionsClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/projects/:projectId/specification-sections/reorder
 */
export function useReorderProjectSpecificationSections(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectSpecificationSections['response'],
			ReorderProjectSpecificationSections['error'],
			{
				projectId: ReorderProjectSpecificationSectionsPathParams['projectId'];
				data?: ReorderProjectSpecificationSections['request'];
			}
		>;
		client?: ReorderProjectSpecificationSections['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectSpecificationSections',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				ReorderProjectSpecificationSections['data'],
				ReorderProjectSpecificationSections['error'],
				ReorderProjectSpecificationSections['request']
			>({
				method: 'patch',
				url: `/api/projects/${projectId}/specification-sections/reorder`,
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
