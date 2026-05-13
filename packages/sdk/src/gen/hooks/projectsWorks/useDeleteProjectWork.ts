import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectWorkMutationResponse,
	DeleteProjectWorkPathParams,
} from '../../types/projectsWorks/DeleteProjectWork';

type DeleteProjectWorkClient = typeof client<
	DeleteProjectWorkMutationResponse,
	Error,
	never
>;
type DeleteProjectWork = {
	data: DeleteProjectWorkMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectWorkClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectWorkClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-works/:id
 */
export function useDeleteProjectWork(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectWork['response'],
			DeleteProjectWork['error'],
			{
				id: DeleteProjectWorkPathParams['id'];
			}
		>;
		client?: DeleteProjectWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectWork',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectWork['data'],
				DeleteProjectWork['error'],
				DeleteProjectWork['request']
			>({
				method: 'delete',
				url: `/api/project-works/${id}`,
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
