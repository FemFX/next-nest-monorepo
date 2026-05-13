import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStorageObjectBySha256PathParams,
	GetStorageObjectBySha256QueryResponse,
} from '../../types/storage/GetStorageObjectBySha256';

type GetStorageObjectBySha256Client = typeof client<
	GetStorageObjectBySha256QueryResponse,
	Error,
	never
>;
type GetStorageObjectBySha256 = {
	data: GetStorageObjectBySha256QueryResponse;
	error: Error;
	request: never;
	pathParams: GetStorageObjectBySha256PathParams;
	queryParams: never;
	headerParams: never;
	response: GetStorageObjectBySha256QueryResponse;
	client: {
		parameters: Partial<Parameters<GetStorageObjectBySha256Client>[0]>;
		return: Awaited<ReturnType<GetStorageObjectBySha256Client>>;
	};
};
export const getStorageObjectBySha256QueryKey = (
	hash: GetStorageObjectBySha256PathParams['hash'],
) =>
	[
		{ url: '/api/storage/objects-by-hash/:hash', params: { hash: hash } },
	] as const;
export type GetStorageObjectBySha256QueryKey = ReturnType<
	typeof getStorageObjectBySha256QueryKey
>;
export function getStorageObjectBySha256QueryOptions(
	hash: GetStorageObjectBySha256PathParams['hash'],
	options: GetStorageObjectBySha256['client']['parameters'] = {},
) {
	const queryKey = getStorageObjectBySha256QueryKey(hash);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetStorageObjectBySha256['data'],
				GetStorageObjectBySha256['error']
			>({
				method: 'get',
				url: `/api/storage/objects-by-hash/${hash}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти по sha256
 * @link /api/storage/objects-by-hash/:hash
 */
export function useGetStorageObjectBySha256<
	TData = GetStorageObjectBySha256['response'],
	TQueryData = GetStorageObjectBySha256['response'],
	TQueryKey extends QueryKey = GetStorageObjectBySha256QueryKey,
>(
	hash: GetStorageObjectBySha256PathParams['hash'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStorageObjectBySha256['response'],
				GetStorageObjectBySha256['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStorageObjectBySha256['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStorageObjectBySha256['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getStorageObjectBySha256QueryKey(hash);
	const query = useQuery({
		...(getStorageObjectBySha256QueryOptions(
			hash,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStorageObjectBySha256['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
