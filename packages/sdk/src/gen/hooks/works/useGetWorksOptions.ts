import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorksOptionsQueryParams,
	GetWorksOptionsQueryResponse,
} from '../../types/works/GetWorksOptions';

type GetWorksOptionsClient = typeof client<
	GetWorksOptionsQueryResponse,
	Error,
	never
>;
type GetWorksOptions = {
	data: GetWorksOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetWorksOptionsQueryParams;
	headerParams: never;
	response: GetWorksOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorksOptionsClient>[0]>;
		return: Awaited<ReturnType<GetWorksOptionsClient>>;
	};
};
export const getWorksOptionsQueryKey = (
	params?: GetWorksOptions['queryParams'],
) => [{ url: '/api/works/options' }, ...(params ? [params] : [])] as const;
export type GetWorksOptionsQueryKey = ReturnType<
	typeof getWorksOptionsQueryKey
>;
export function getWorksOptionsQueryOptions(
	params?: GetWorksOptions['queryParams'],
	options: GetWorksOptions['client']['parameters'] = {},
) {
	const queryKey = getWorksOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorksOptions['data'],
				GetWorksOptions['error']
			>({
				method: 'get',
				url: '/api/works/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/works/options
 */
export function useGetWorksOptions<
	TData = GetWorksOptions['response'],
	TQueryData = GetWorksOptions['response'],
	TQueryKey extends QueryKey = GetWorksOptionsQueryKey,
>(
	params?: GetWorksOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorksOptions['response'],
				GetWorksOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorksOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorksOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorksOptionsQueryKey(params);
	const query = useQuery({
		...(getWorksOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorksOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
