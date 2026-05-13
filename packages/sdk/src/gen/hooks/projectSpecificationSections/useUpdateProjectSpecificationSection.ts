import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectSpecificationSectionMutationRequest,
	UpdateProjectSpecificationSectionMutationResponse,
	UpdateProjectSpecificationSectionPathParams,
} from '../../types/projectSpecificationSections/UpdateProjectSpecificationSection';

type UpdateProjectSpecificationSectionClient = typeof client<
	UpdateProjectSpecificationSectionMutationResponse,
	Error,
	UpdateProjectSpecificationSectionMutationRequest
>;
type UpdateProjectSpecificationSection = {
	data: UpdateProjectSpecificationSectionMutationResponse;
	error: Error;
	request: UpdateProjectSpecificationSectionMutationRequest;
	pathParams: UpdateProjectSpecificationSectionPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectSpecificationSectionMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectSpecificationSectionClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectSpecificationSectionClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-specification-sections/:id
 */
export function useUpdateProjectSpecificationSection(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectSpecificationSection['response'],
			UpdateProjectSpecificationSection['error'],
			{
				id: UpdateProjectSpecificationSectionPathParams['id'];
				data?: UpdateProjectSpecificationSection['request'];
			}
		>;
		client?: UpdateProjectSpecificationSection['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectSpecificationSection',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectSpecificationSection['data'],
				UpdateProjectSpecificationSection['error'],
				UpdateProjectSpecificationSection['request']
			>({
				method: 'patch',
				url: `/api/project-specification-sections/${id}`,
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
