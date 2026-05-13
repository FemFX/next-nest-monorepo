import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTotalSizeQueryResponse } from '../../types/storage/GetTotalSize';

type GetTotalSizeClient = typeof client<
	GetTotalSizeQueryResponse,
	Error,
	never
>;
type GetTotalSize = {
	data: GetTotalSizeQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTotalSizeQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTotalSizeClient>[0]>;
		return: Awaited<ReturnType<GetTotalSizeClient>>;
	};
};
export const getTotalSizeQueryKey = () =>
	[{ url: '/api/storage/size' }] as const;
export type GetTotalSizeQueryKey = ReturnType<typeof getTotalSizeQueryKey>;
export function getTotalSizeQueryOptions(
	options: GetTotalSize['client']['parameters'] = {},
) {
	const queryKey = getTotalSizeQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTotalSize['data'], GetTotalSize['error']>({
				method: 'get',
				url: '/api/storage/size',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Размер диска
 * @link /api/storage/size
 */
export function useGetTotalSize<
	TData = GetTotalSize['response'],
	TQueryData = GetTotalSize['response'],
	TQueryKey extends QueryKey = GetTotalSizeQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTotalSize['response'],
				GetTotalSize['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTotalSize['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTotalSize['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTotalSizeQueryKey();
	const query = useQuery({
		...(getTotalSizeQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTotalSize['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
