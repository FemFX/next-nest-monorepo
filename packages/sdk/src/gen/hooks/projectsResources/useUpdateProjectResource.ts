import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectResourceMutationRequest,
	UpdateProjectResourceMutationResponse,
	UpdateProjectResourcePathParams,
} from '../../types/projectsResources/UpdateProjectResource';

type UpdateProjectResourceClient = typeof client<
	UpdateProjectResourceMutationResponse,
	Error,
	UpdateProjectResourceMutationRequest
>;
type UpdateProjectResource = {
	data: UpdateProjectResourceMutationResponse;
	error: Error;
	request: UpdateProjectResourceMutationRequest;
	pathParams: UpdateProjectResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectResourceClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectResourceClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-resources/:id
 */
export function useUpdateProjectResource(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectResource['response'],
			UpdateProjectResource['error'],
			{
				id: UpdateProjectResourcePathParams['id'];
				data?: UpdateProjectResource['request'];
			}
		>;
		client?: UpdateProjectResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectResource',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectResource['data'],
				UpdateProjectResource['error'],
				UpdateProjectResource['request']
			>({
				method: 'patch',
				url: `/api/project-resources/${id}`,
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
