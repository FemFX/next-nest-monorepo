import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	HandleProjectSpecificationSectionsMutationRequest,
	HandleProjectSpecificationSectionsMutationResponse,
	HandleProjectSpecificationSectionsPathParams,
} from '../../types/projectSpecificationSections/HandleProjectSpecificationSections';

type HandleProjectSpecificationSectionsClient = typeof client<
	HandleProjectSpecificationSectionsMutationResponse,
	Error,
	HandleProjectSpecificationSectionsMutationRequest
>;
type HandleProjectSpecificationSections = {
	data: HandleProjectSpecificationSectionsMutationResponse;
	error: Error;
	request: HandleProjectSpecificationSectionsMutationRequest;
	pathParams: HandleProjectSpecificationSectionsPathParams;
	queryParams: never;
	headerParams: never;
	response: HandleProjectSpecificationSectionsMutationResponse;
	client: {
		parameters: Partial<
			Parameters<HandleProjectSpecificationSectionsClient>[0]
		>;
		return: Awaited<ReturnType<HandleProjectSpecificationSectionsClient>>;
	};
};
/**
 * @summary Редактировать несколько
 * @link /api/projects/:projectId/specification-sections/bulk
 */
export function useHandleProjectSpecificationSections(
	options: {
		mutation?: UseMutationOptions<
			HandleProjectSpecificationSections['response'],
			HandleProjectSpecificationSections['error'],
			{
				projectId: HandleProjectSpecificationSectionsPathParams['projectId'];
				data: HandleProjectSpecificationSections['request'];
			}
		>;
		client?: HandleProjectSpecificationSections['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useHandleProjectSpecificationSections',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				HandleProjectSpecificationSections['data'],
				HandleProjectSpecificationSections['error'],
				HandleProjectSpecificationSections['request']
			>({
				method: 'patch',
				url: `/api/projects/${projectId}/specification-sections/bulk`,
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
