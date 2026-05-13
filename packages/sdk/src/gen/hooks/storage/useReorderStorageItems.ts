import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderStorageItemsMutationRequest,
	ReorderStorageItemsMutationResponse,
} from '../../types/storage/ReorderStorageItems';

type ReorderStorageItemsClient = typeof client<
	ReorderStorageItemsMutationResponse,
	Error,
	ReorderStorageItemsMutationRequest
>;
type ReorderStorageItems = {
	data: ReorderStorageItemsMutationResponse;
	error: Error;
	request: ReorderStorageItemsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderStorageItemsMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderStorageItemsClient>[0]>;
		return: Awaited<ReturnType<ReorderStorageItemsClient>>;
	};
};
/**
 * @summary Отсортировать
 * @link /api/storage/reorder
 */
export function useReorderStorageItems(
	options: {
		mutation?: UseMutationOptions<
			ReorderStorageItems['response'],
			ReorderStorageItems['error'],
			{
				data: ReorderStorageItems['request'];
			}
		>;
		client?: ReorderStorageItems['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderStorageItems',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderStorageItems['data'],
				ReorderStorageItems['error'],
				ReorderStorageItems['request']
			>({
				method: 'post',
				url: '/api/storage/reorder',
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
