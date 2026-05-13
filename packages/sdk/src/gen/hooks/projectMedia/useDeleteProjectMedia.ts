import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectMediaMutationResponse,
	DeleteProjectMediaPathParams,
} from '../../types/projectMedia/DeleteProjectMedia';

type DeleteProjectMediaClient = typeof client<
	DeleteProjectMediaMutationResponse,
	Error,
	never
>;
type DeleteProjectMedia = {
	data: DeleteProjectMediaMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectMediaPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectMediaMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectMediaClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectMediaClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-media-files/:id
 */
export function useDeleteProjectMedia(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectMedia['response'],
			DeleteProjectMedia['error'],
			{
				id: DeleteProjectMediaPathParams['id'];
			}
		>;
		client?: DeleteProjectMedia['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectMedia',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectMedia['data'],
				DeleteProjectMedia['error'],
				DeleteProjectMedia['request']
			>({
				method: 'delete',
				url: `/api/project-media-files/${id}`,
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
