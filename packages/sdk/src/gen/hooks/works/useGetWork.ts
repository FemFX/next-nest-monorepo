import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkPathParams,
	GetWorkQueryResponse,
} from '../../types/works/GetWork';

type GetWorkClient = typeof client<GetWorkQueryResponse, Error, never>;
type GetWork = {
	data: GetWorkQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkClient>[0]>;
		return: Awaited<ReturnType<GetWorkClient>>;
	};
};
export const getWorkQueryKey = (id: GetWorkPathParams['id']) =>
	[{ url: '/api/works/:id', params: { id: id } }] as const;
export type GetWorkQueryKey = ReturnType<typeof getWorkQueryKey>;
export function getWorkQueryOptions(
	id: GetWorkPathParams['id'],
	options: GetWork['client']['parameters'] = {},
) {
	const queryKey = getWorkQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetWork['data'], GetWork['error']>({
				method: 'get',
				url: `/api/works/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/works/:id
 */
export function useGetWork<
	TData = GetWork['response'],
	TQueryData = GetWork['response'],
	TQueryKey extends QueryKey = GetWorkQueryKey,
>(
	id: GetWorkPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWork['response'],
				GetWork['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWork['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWork['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkQueryKey(id);
	const query = useQuery({
		...(getWorkQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWork['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
