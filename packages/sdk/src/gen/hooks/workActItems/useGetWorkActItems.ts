import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkActItemsPathParams,
	GetWorkActItemsQueryResponse,
} from '../../types/workActItems/GetWorkActItems';

type GetWorkActItemsClient = typeof client<
	GetWorkActItemsQueryResponse,
	Error,
	never
>;
type GetWorkActItems = {
	data: GetWorkActItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkActItemsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkActItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkActItemsClient>[0]>;
		return: Awaited<ReturnType<GetWorkActItemsClient>>;
	};
};
export const getWorkActItemsQueryKey = (id: GetWorkActItemsPathParams['id']) =>
	[{ url: '/api/work-acts/:id/items', params: { id: id } }] as const;
export type GetWorkActItemsQueryKey = ReturnType<
	typeof getWorkActItemsQueryKey
>;
export function getWorkActItemsQueryOptions(
	id: GetWorkActItemsPathParams['id'],
	options: GetWorkActItems['client']['parameters'] = {},
) {
	const queryKey = getWorkActItemsQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorkActItems['data'],
				GetWorkActItems['error']
			>({
				method: 'get',
				url: `/api/work-acts/${id}/items`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/work-acts/:id/items
 */
export function useGetWorkActItems<
	TData = GetWorkActItems['response'],
	TQueryData = GetWorkActItems['response'],
	TQueryKey extends QueryKey = GetWorkActItemsQueryKey,
>(
	id: GetWorkActItemsPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkActItems['response'],
				GetWorkActItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkActItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkActItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkActItemsQueryKey(id);
	const query = useQuery({
		...(getWorkActItemsQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkActItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
