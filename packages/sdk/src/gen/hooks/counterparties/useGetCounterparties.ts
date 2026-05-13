import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCounterpartiesQueryParams,
	GetCounterpartiesQueryResponse,
} from '../../types/counterparties/GetCounterparties';

type GetCounterpartiesClient = typeof client<
	GetCounterpartiesQueryResponse,
	Error,
	never
>;
type GetCounterparties = {
	data: GetCounterpartiesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetCounterpartiesQueryParams;
	headerParams: never;
	response: GetCounterpartiesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCounterpartiesClient>[0]>;
		return: Awaited<ReturnType<GetCounterpartiesClient>>;
	};
};
export const getCounterpartiesQueryKey = (
	params?: GetCounterparties['queryParams'],
) => [{ url: '/api/counterparties' }, ...(params ? [params] : [])] as const;
export type GetCounterpartiesQueryKey = ReturnType<
	typeof getCounterpartiesQueryKey
>;
export function getCounterpartiesQueryOptions(
	params?: GetCounterparties['queryParams'],
	options: GetCounterparties['client']['parameters'] = {},
) {
	const queryKey = getCounterpartiesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCounterparties['data'],
				GetCounterparties['error']
			>({
				method: 'get',
				url: '/api/counterparties',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/counterparties
 */
export function useGetCounterparties<
	TData = GetCounterparties['response'],
	TQueryData = GetCounterparties['response'],
	TQueryKey extends QueryKey = GetCounterpartiesQueryKey,
>(
	params?: GetCounterparties['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCounterparties['response'],
				GetCounterparties['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCounterparties['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCounterparties['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCounterpartiesQueryKey(params);
	const query = useQuery({
		...(getCounterpartiesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCounterparties['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
