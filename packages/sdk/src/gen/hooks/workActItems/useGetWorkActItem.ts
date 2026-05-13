import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkActItemPathParams,
	GetWorkActItemQueryResponse,
} from '../../types/workActItems/GetWorkActItem';

type GetWorkActItemClient = typeof client<
	GetWorkActItemQueryResponse,
	Error,
	never
>;
type GetWorkActItem = {
	data: GetWorkActItemQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkActItemPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkActItemQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkActItemClient>[0]>;
		return: Awaited<ReturnType<GetWorkActItemClient>>;
	};
};
export const getWorkActItemQueryKey = (id: GetWorkActItemPathParams['id']) =>
	[{ url: '/api/work-act-items/:id', params: { id: id } }] as const;
export type GetWorkActItemQueryKey = ReturnType<typeof getWorkActItemQueryKey>;
export function getWorkActItemQueryOptions(
	id: GetWorkActItemPathParams['id'],
	options: GetWorkActItem['client']['parameters'] = {},
) {
	const queryKey = getWorkActItemQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetWorkActItem['data'], GetWorkActItem['error']>(
				{
					method: 'get',
					url: `/api/work-act-items/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/work-act-items/:id
 */
export function useGetWorkActItem<
	TData = GetWorkActItem['response'],
	TQueryData = GetWorkActItem['response'],
	TQueryKey extends QueryKey = GetWorkActItemQueryKey,
>(
	id: GetWorkActItemPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkActItem['response'],
				GetWorkActItem['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkActItem['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkActItem['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkActItemQueryKey(id);
	const query = useQuery({
		...(getWorkActItemQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkActItem['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
