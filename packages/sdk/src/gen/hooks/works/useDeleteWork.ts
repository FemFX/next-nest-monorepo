import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteWorkMutationResponse,
	DeleteWorkPathParams,
} from '../../types/works/DeleteWork';

type DeleteWorkClient = typeof client<DeleteWorkMutationResponse, Error, never>;
type DeleteWork = {
	data: DeleteWorkMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteWorkClient>[0]>;
		return: Awaited<ReturnType<DeleteWorkClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/works/:id
 */
export function useDeleteWork(
	options: {
		mutation?: UseMutationOptions<
			DeleteWork['response'],
			DeleteWork['error'],
			{
				id: DeleteWorkPathParams['id'];
			}
		>;
		client?: DeleteWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteWork');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteWork['data'],
				DeleteWork['error'],
				DeleteWork['request']
			>({
				method: 'delete',
				url: `/api/works/${id}`,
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
