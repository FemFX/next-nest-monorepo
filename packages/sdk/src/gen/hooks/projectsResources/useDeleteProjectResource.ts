import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectResourceMutationResponse,
	DeleteProjectResourcePathParams,
} from '../../types/projectsResources/DeleteProjectResource';

type DeleteProjectResourceClient = typeof client<
	DeleteProjectResourceMutationResponse,
	Error,
	never
>;
type DeleteProjectResource = {
	data: DeleteProjectResourceMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectResourceClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectResourceClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-resources/:id
 */
export function useDeleteProjectResource(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectResource['response'],
			DeleteProjectResource['error'],
			{
				id: DeleteProjectResourcePathParams['id'];
			}
		>;
		client?: DeleteProjectResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectResource',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectResource['data'],
				DeleteProjectResource['error'],
				DeleteProjectResource['request']
			>({
				method: 'delete',
				url: `/api/project-resources/${id}`,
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
