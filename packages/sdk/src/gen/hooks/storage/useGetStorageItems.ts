import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStorageItemsQueryParams,
	GetStorageItemsQueryResponse,
} from '../../types/storage/GetStorageItems';

type GetStorageItemsClient = typeof client<
	GetStorageItemsQueryResponse,
	Error,
	never
>;
type GetStorageItems = {
	data: GetStorageItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetStorageItemsQueryParams;
	headerParams: never;
	response: GetStorageItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStorageItemsClient>[0]>;
		return: Awaited<ReturnType<GetStorageItemsClient>>;
	};
};
export const getStorageItemsQueryKey = (
	params?: GetStorageItems['queryParams'],
) => [{ url: '/api/storage' }, ...(params ? [params] : [])] as const;
export type GetStorageItemsQueryKey = ReturnType<
	typeof getStorageItemsQueryKey
>;
export function getStorageItemsQueryOptions(
	params?: GetStorageItems['queryParams'],
	options: GetStorageItems['client']['parameters'] = {},
) {
	const queryKey = getStorageItemsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetStorageItems['data'],
				GetStorageItems['error']
			>({
				method: 'get',
				url: '/api/storage',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/storage
 */
export function useGetStorageItems<
	TData = GetStorageItems['response'],
	TQueryData = GetStorageItems['response'],
	TQueryKey extends QueryKey = GetStorageItemsQueryKey,
>(
	params?: GetStorageItems['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStorageItems['response'],
				GetStorageItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStorageItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStorageItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStorageItemsQueryKey(params);
	const query = useQuery({
		...(getStorageItemsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStorageItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
