import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkActPathParams,
	GetWorkActQueryResponse,
} from '../../types/workActs/GetWorkAct';

type GetWorkActClient = typeof client<GetWorkActQueryResponse, Error, never>;
type GetWorkAct = {
	data: GetWorkActQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkActPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkActQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkActClient>[0]>;
		return: Awaited<ReturnType<GetWorkActClient>>;
	};
};
export const getWorkActQueryKey = (id: GetWorkActPathParams['id']) =>
	[{ url: '/api/work-acts/:id', params: { id: id } }] as const;
export type GetWorkActQueryKey = ReturnType<typeof getWorkActQueryKey>;
export function getWorkActQueryOptions(
	id: GetWorkActPathParams['id'],
	options: GetWorkAct['client']['parameters'] = {},
) {
	const queryKey = getWorkActQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetWorkAct['data'], GetWorkAct['error']>({
				method: 'get',
				url: `/api/work-acts/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/work-acts/:id
 */
export function useGetWorkAct<
	TData = GetWorkAct['response'],
	TQueryData = GetWorkAct['response'],
	TQueryKey extends QueryKey = GetWorkActQueryKey,
>(
	id: GetWorkActPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkAct['response'],
				GetWorkAct['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkAct['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkAct['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkActQueryKey(id);
	const query = useQuery({
		...(getWorkActQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkAct['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
