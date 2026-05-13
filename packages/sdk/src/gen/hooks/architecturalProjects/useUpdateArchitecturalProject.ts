import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateArchitecturalProjectMutationRequest,
	UpdateArchitecturalProjectMutationResponse,
	UpdateArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/UpdateArchitecturalProject';

type UpdateArchitecturalProjectClient = typeof client<
	UpdateArchitecturalProjectMutationResponse,
	Error,
	UpdateArchitecturalProjectMutationRequest
>;
type UpdateArchitecturalProject = {
	data: UpdateArchitecturalProjectMutationResponse;
	error: Error;
	request: UpdateArchitecturalProjectMutationRequest;
	pathParams: UpdateArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<UpdateArchitecturalProjectClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/architectural-projects/:id
 */
export function useUpdateArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			UpdateArchitecturalProject['response'],
			UpdateArchitecturalProject['error'],
			{
				id: UpdateArchitecturalProjectPathParams['id'];
				data?: UpdateArchitecturalProject['request'];
			}
		>;
		client?: UpdateArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateArchitecturalProject['data'],
				UpdateArchitecturalProject['error'],
				UpdateArchitecturalProject['request']
			>({
				method: 'patch',
				url: `/api/architectural-projects/${id}`,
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
