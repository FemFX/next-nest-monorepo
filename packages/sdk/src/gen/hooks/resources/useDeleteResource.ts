import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteResourceMutationResponse,
	DeleteResourcePathParams,
} from '../../types/resources/DeleteResource';

type DeleteResourceClient = typeof client<
	DeleteResourceMutationResponse,
	Error,
	never
>;
type DeleteResource = {
	data: DeleteResourceMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteResourceClient>[0]>;
		return: Awaited<ReturnType<DeleteResourceClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/resources/:id
 */
export function useDeleteResource(
	options: {
		mutation?: UseMutationOptions<
			DeleteResource['response'],
			DeleteResource['error'],
			{
				id: DeleteResourcePathParams['id'];
			}
		>;
		client?: DeleteResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteResource');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteResource['data'],
				DeleteResource['error'],
				DeleteResource['request']
			>({
				method: 'delete',
				url: `/api/resources/${id}`,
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
