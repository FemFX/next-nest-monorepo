import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectSpecificationSectionMutationRequest,
	CreateProjectSpecificationSectionMutationResponse,
	CreateProjectSpecificationSectionPathParams,
} from '../../types/projectSpecificationSections/CreateProjectSpecificationSection';

type CreateProjectSpecificationSectionClient = typeof client<
	CreateProjectSpecificationSectionMutationResponse,
	Error,
	CreateProjectSpecificationSectionMutationRequest
>;
type CreateProjectSpecificationSection = {
	data: CreateProjectSpecificationSectionMutationResponse;
	error: Error;
	request: CreateProjectSpecificationSectionMutationRequest;
	pathParams: CreateProjectSpecificationSectionPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectSpecificationSectionMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectSpecificationSectionClient>[0]>;
		return: Awaited<ReturnType<CreateProjectSpecificationSectionClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/specification-sections
 */
export function useCreateProjectSpecificationSection(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectSpecificationSection['response'],
			CreateProjectSpecificationSection['error'],
			{
				projectId: CreateProjectSpecificationSectionPathParams['projectId'];
				data: CreateProjectSpecificationSection['request'];
			}
		>;
		client?: CreateProjectSpecificationSection['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectSpecificationSection',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectSpecificationSection['data'],
				CreateProjectSpecificationSection['error'],
				CreateProjectSpecificationSection['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/specification-sections`,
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
