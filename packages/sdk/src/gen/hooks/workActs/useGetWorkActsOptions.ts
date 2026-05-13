import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkActsOptionsQueryParams,
	GetWorkActsOptionsQueryResponse,
} from '../../types/workActs/GetWorkActsOptions';

type GetWorkActsOptionsClient = typeof client<
	GetWorkActsOptionsQueryResponse,
	Error,
	never
>;
type GetWorkActsOptions = {
	data: GetWorkActsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetWorkActsOptionsQueryParams;
	headerParams: never;
	response: GetWorkActsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkActsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetWorkActsOptionsClient>>;
	};
};
export const getWorkActsOptionsQueryKey = (
	params?: GetWorkActsOptions['queryParams'],
) => [{ url: '/api/work-acts/options' }, ...(params ? [params] : [])] as const;
export type GetWorkActsOptionsQueryKey = ReturnType<
	typeof getWorkActsOptionsQueryKey
>;
export function getWorkActsOptionsQueryOptions(
	params?: GetWorkActsOptions['queryParams'],
	options: GetWorkActsOptions['client']['parameters'] = {},
) {
	const queryKey = getWorkActsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorkActsOptions['data'],
				GetWorkActsOptions['error']
			>({
				method: 'get',
				url: '/api/work-acts/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/work-acts/options
 */
export function useGetWorkActsOptions<
	TData = GetWorkActsOptions['response'],
	TQueryData = GetWorkActsOptions['response'],
	TQueryKey extends QueryKey = GetWorkActsOptionsQueryKey,
>(
	params?: GetWorkActsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkActsOptions['response'],
				GetWorkActsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkActsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkActsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkActsOptionsQueryKey(params);
	const query = useQuery({
		...(getWorkActsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkActsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
