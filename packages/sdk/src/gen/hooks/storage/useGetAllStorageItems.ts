import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetAllStorageItemsQueryResponse } from '../../types/storage/GetAllStorageItems';

type GetAllStorageItemsClient = typeof client<
	GetAllStorageItemsQueryResponse,
	Error,
	never
>;
type GetAllStorageItems = {
	data: GetAllStorageItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetAllStorageItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetAllStorageItemsClient>[0]>;
		return: Awaited<ReturnType<GetAllStorageItemsClient>>;
	};
};
export const getAllStorageItemsQueryKey = () =>
	[{ url: '/api/storage/all-items' }] as const;
export type GetAllStorageItemsQueryKey = ReturnType<
	typeof getAllStorageItemsQueryKey
>;
export function getAllStorageItemsQueryOptions(
	options: GetAllStorageItems['client']['parameters'] = {},
) {
	const queryKey = getAllStorageItemsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetAllStorageItems['data'],
				GetAllStorageItems['error']
			>({
				method: 'get',
				url: '/api/storage/all-items',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Глобальное хранилище
 * @link /api/storage/all-items
 */
export function useGetAllStorageItems<
	TData = GetAllStorageItems['response'],
	TQueryData = GetAllStorageItems['response'],
	TQueryKey extends QueryKey = GetAllStorageItemsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetAllStorageItems['response'],
				GetAllStorageItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetAllStorageItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetAllStorageItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getAllStorageItemsQueryKey();
	const query = useQuery({
		...(getAllStorageItemsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetAllStorageItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
