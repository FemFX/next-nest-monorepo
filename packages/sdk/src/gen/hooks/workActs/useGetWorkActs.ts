import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkActsQueryParams,
	GetWorkActsQueryResponse,
} from '../../types/workActs/GetWorkActs';

type GetWorkActsClient = typeof client<GetWorkActsQueryResponse, Error, never>;
type GetWorkActs = {
	data: GetWorkActsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetWorkActsQueryParams;
	headerParams: never;
	response: GetWorkActsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkActsClient>[0]>;
		return: Awaited<ReturnType<GetWorkActsClient>>;
	};
};
export const getWorkActsQueryKey = (params?: GetWorkActs['queryParams']) =>
	[{ url: '/api/work-acts' }, ...(params ? [params] : [])] as const;
export type GetWorkActsQueryKey = ReturnType<typeof getWorkActsQueryKey>;
export function getWorkActsQueryOptions(
	params?: GetWorkActs['queryParams'],
	options: GetWorkActs['client']['parameters'] = {},
) {
	const queryKey = getWorkActsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetWorkActs['data'], GetWorkActs['error']>({
				method: 'get',
				url: '/api/work-acts',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/work-acts
 */
export function useGetWorkActs<
	TData = GetWorkActs['response'],
	TQueryData = GetWorkActs['response'],
	TQueryKey extends QueryKey = GetWorkActsQueryKey,
>(
	params?: GetWorkActs['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkActs['response'],
				GetWorkActs['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkActs['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkActs['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkActsQueryKey(params);
	const query = useQuery({
		...(getWorkActsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkActs['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
