import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectSpecificationSectionsMutationRequest,
	CreateProjectSpecificationSectionsMutationResponse,
	CreateProjectSpecificationSectionsPathParams,
} from '../../types/projectSpecificationSections/CreateProjectSpecificationSections';

type CreateProjectSpecificationSectionsClient = typeof client<
	CreateProjectSpecificationSectionsMutationResponse,
	Error,
	CreateProjectSpecificationSectionsMutationRequest
>;
type CreateProjectSpecificationSections = {
	data: CreateProjectSpecificationSectionsMutationResponse;
	error: Error;
	request: CreateProjectSpecificationSectionsMutationRequest;
	pathParams: CreateProjectSpecificationSectionsPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectSpecificationSectionsMutationResponse;
	client: {
		parameters: Partial<
			Parameters<CreateProjectSpecificationSectionsClient>[0]
		>;
		return: Awaited<ReturnType<CreateProjectSpecificationSectionsClient>>;
	};
};
/**
 * @summary Создать несколько
 * @link /api/projects/:projectId/specification-sections/bulk
 */
export function useCreateProjectSpecificationSections(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectSpecificationSections['response'],
			CreateProjectSpecificationSections['error'],
			{
				projectId: CreateProjectSpecificationSectionsPathParams['projectId'];
				data: CreateProjectSpecificationSections['request'];
			}
		>;
		client?: CreateProjectSpecificationSections['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectSpecificationSections',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectSpecificationSections['data'],
				CreateProjectSpecificationSections['error'],
				CreateProjectSpecificationSections['request']
			>({
				method: 'post',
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
