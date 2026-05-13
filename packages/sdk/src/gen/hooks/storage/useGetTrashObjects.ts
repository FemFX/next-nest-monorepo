import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTrashObjectsQueryResponse } from '../../types/storage/GetTrashObjects';

type GetTrashObjectsClient = typeof client<
	GetTrashObjectsQueryResponse,
	Error,
	never
>;
type GetTrashObjects = {
	data: GetTrashObjectsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTrashObjectsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTrashObjectsClient>[0]>;
		return: Awaited<ReturnType<GetTrashObjectsClient>>;
	};
};
export const getTrashObjectsQueryKey = () =>
	[{ url: '/api/storage/trash-items' }] as const;
export type GetTrashObjectsQueryKey = ReturnType<
	typeof getTrashObjectsQueryKey
>;
export function getTrashObjectsQueryOptions(
	options: GetTrashObjects['client']['parameters'] = {},
) {
	const queryKey = getTrashObjectsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTrashObjects['data'],
				GetTrashObjects['error']
			>({
				method: 'get',
				url: '/api/storage/trash-items',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Корзина
 * @link /api/storage/trash-items
 */
export function useGetTrashObjects<
	TData = GetTrashObjects['response'],
	TQueryData = GetTrashObjects['response'],
	TQueryKey extends QueryKey = GetTrashObjectsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTrashObjects['response'],
				GetTrashObjects['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTrashObjects['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTrashObjects['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTrashObjectsQueryKey();
	const query = useQuery({
		...(getTrashObjectsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTrashObjects['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
