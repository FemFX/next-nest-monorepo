import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetStorageObjectsQueryResponse } from '../../types/storageObjects/GetStorageObjects';

type GetStorageObjectsClient = typeof client<
	GetStorageObjectsQueryResponse,
	Error,
	never
>;
type GetStorageObjects = {
	data: GetStorageObjectsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetStorageObjectsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStorageObjectsClient>[0]>;
		return: Awaited<ReturnType<GetStorageObjectsClient>>;
	};
};
export const getStorageObjectsQueryKey = () =>
	[{ url: '/api/storage/objects' }] as const;
export type GetStorageObjectsQueryKey = ReturnType<
	typeof getStorageObjectsQueryKey
>;
export function getStorageObjectsQueryOptions(
	options: GetStorageObjects['client']['parameters'] = {},
) {
	const queryKey = getStorageObjectsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetStorageObjects['data'],
				GetStorageObjects['error']
			>({
				method: 'get',
				url: '/api/storage/objects',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/storage/objects
 */
export function useGetStorageObjects<
	TData = GetStorageObjects['response'],
	TQueryData = GetStorageObjects['response'],
	TQueryKey extends QueryKey = GetStorageObjectsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStorageObjects['response'],
				GetStorageObjects['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStorageObjects['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStorageObjects['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStorageObjectsQueryKey();
	const query = useQuery({
		...(getStorageObjectsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStorageObjects['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
