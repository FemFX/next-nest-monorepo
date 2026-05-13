import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectSpecificationSectionMutationResponse,
	DeleteProjectSpecificationSectionPathParams,
} from '../../types/projectSpecificationSections/DeleteProjectSpecificationSection';

type DeleteProjectSpecificationSectionClient = typeof client<
	DeleteProjectSpecificationSectionMutationResponse,
	Error,
	never
>;
type DeleteProjectSpecificationSection = {
	data: DeleteProjectSpecificationSectionMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectSpecificationSectionPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectSpecificationSectionMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectSpecificationSectionClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectSpecificationSectionClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-specification-sections/:id
 */
export function useDeleteProjectSpecificationSection(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectSpecificationSection['response'],
			DeleteProjectSpecificationSection['error'],
			{
				id: DeleteProjectSpecificationSectionPathParams['id'];
			}
		>;
		client?: DeleteProjectSpecificationSection['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectSpecificationSection',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectSpecificationSection['data'],
				DeleteProjectSpecificationSection['error'],
				DeleteProjectSpecificationSection['request']
			>({
				method: 'delete',
				url: `/api/project-specification-sections/${id}`,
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
