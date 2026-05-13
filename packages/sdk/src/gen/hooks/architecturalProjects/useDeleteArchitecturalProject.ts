import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteArchitecturalProjectMutationResponse,
	DeleteArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/DeleteArchitecturalProject';

type DeleteArchitecturalProjectClient = typeof client<
	DeleteArchitecturalProjectMutationResponse,
	Error,
	never
>;
type DeleteArchitecturalProject = {
	data: DeleteArchitecturalProjectMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<DeleteArchitecturalProjectClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/architectural-projects/:id
 */
export function useDeleteArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			DeleteArchitecturalProject['response'],
			DeleteArchitecturalProject['error'],
			{
				id: DeleteArchitecturalProjectPathParams['id'];
			}
		>;
		client?: DeleteArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteArchitecturalProject['data'],
				DeleteArchitecturalProject['error'],
				DeleteArchitecturalProject['request']
			>({
				method: 'delete',
				url: `/api/architectural-projects/${id}`,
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
