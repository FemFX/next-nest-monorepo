import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStorageObjectPathParams,
	GetStorageObjectQueryResponse,
} from '../../types/storageObjects/GetStorageObject';

type GetStorageObjectClient = typeof client<
	GetStorageObjectQueryResponse,
	Error,
	never
>;
type GetStorageObject = {
	data: GetStorageObjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetStorageObjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetStorageObjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStorageObjectClient>[0]>;
		return: Awaited<ReturnType<GetStorageObjectClient>>;
	};
};
export const getStorageObjectQueryKey = (
	id: GetStorageObjectPathParams['id'],
) => [{ url: '/api/storage/objects/:id', params: { id: id } }] as const;
export type GetStorageObjectQueryKey = ReturnType<
	typeof getStorageObjectQueryKey
>;
export function getStorageObjectQueryOptions(
	id: GetStorageObjectPathParams['id'],
	options: GetStorageObject['client']['parameters'] = {},
) {
	const queryKey = getStorageObjectQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetStorageObject['data'],
				GetStorageObject['error']
			>({
				method: 'get',
				url: `/api/storage/objects/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/storage/objects/:id
 */
export function useGetStorageObject<
	TData = GetStorageObject['response'],
	TQueryData = GetStorageObject['response'],
	TQueryKey extends QueryKey = GetStorageObjectQueryKey,
>(
	id: GetStorageObjectPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStorageObject['response'],
				GetStorageObject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStorageObject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStorageObject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStorageObjectQueryKey(id);
	const query = useQuery({
		...(getStorageObjectQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStorageObject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
