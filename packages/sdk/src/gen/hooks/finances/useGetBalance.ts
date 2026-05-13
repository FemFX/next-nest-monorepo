import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetBalanceQueryResponse } from '../../types/finances/GetBalance';

type GetBalanceClient = typeof client<GetBalanceQueryResponse, Error, never>;
type GetBalance = {
	data: GetBalanceQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetBalanceQueryResponse;
	client: {
		parameters: Partial<Parameters<GetBalanceClient>[0]>;
		return: Awaited<ReturnType<GetBalanceClient>>;
	};
};
export const getBalanceQueryKey = () =>
	[{ url: '/api/finances/balance' }] as const;
export type GetBalanceQueryKey = ReturnType<typeof getBalanceQueryKey>;
export function getBalanceQueryOptions(
	options: GetBalance['client']['parameters'] = {},
) {
	const queryKey = getBalanceQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetBalance['data'], GetBalance['error']>({
				method: 'get',
				url: '/api/finances/balance',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Баланс
 * @link /api/finances/balance
 */
export function useGetBalance<
	TData = GetBalance['response'],
	TQueryData = GetBalance['response'],
	TQueryKey extends QueryKey = GetBalanceQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetBalance['response'],
				GetBalance['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetBalance['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetBalance['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getBalanceQueryKey();
	const query = useQuery({
		...(getBalanceQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetBalance['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
