import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCounterpartyOptionsQueryParams,
	GetCounterpartyOptionsQueryResponse,
} from '../../types/counterparties/GetCounterpartyOptions';

type GetCounterpartyOptionsClient = typeof client<
	GetCounterpartyOptionsQueryResponse,
	Error,
	never
>;
type GetCounterpartyOptions = {
	data: GetCounterpartyOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetCounterpartyOptionsQueryParams;
	headerParams: never;
	response: GetCounterpartyOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCounterpartyOptionsClient>[0]>;
		return: Awaited<ReturnType<GetCounterpartyOptionsClient>>;
	};
};
export const getCounterpartyOptionsQueryKey = (
	params?: GetCounterpartyOptions['queryParams'],
) =>
	[
		{ url: '/api/counterparties/options' },
		...(params ? [params] : []),
	] as const;
export type GetCounterpartyOptionsQueryKey = ReturnType<
	typeof getCounterpartyOptionsQueryKey
>;
export function getCounterpartyOptionsQueryOptions(
	params?: GetCounterpartyOptions['queryParams'],
	options: GetCounterpartyOptions['client']['parameters'] = {},
) {
	const queryKey = getCounterpartyOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCounterpartyOptions['data'],
				GetCounterpartyOptions['error']
			>({
				method: 'get',
				url: '/api/counterparties/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/counterparties/options
 */
export function useGetCounterpartyOptions<
	TData = GetCounterpartyOptions['response'],
	TQueryData = GetCounterpartyOptions['response'],
	TQueryKey extends QueryKey = GetCounterpartyOptionsQueryKey,
>(
	params?: GetCounterpartyOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCounterpartyOptions['response'],
				GetCounterpartyOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCounterpartyOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCounterpartyOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getCounterpartyOptionsQueryKey(params);
	const query = useQuery({
		...(getCounterpartyOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCounterpartyOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
