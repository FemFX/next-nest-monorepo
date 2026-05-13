import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetServicePathParams,
	GetServiceQueryResponse,
} from '../../types/services/GetService';

type GetServiceClient = typeof client<GetServiceQueryResponse, Error, never>;
type GetService = {
	data: GetServiceQueryResponse;
	error: Error;
	request: never;
	pathParams: GetServicePathParams;
	queryParams: never;
	headerParams: never;
	response: GetServiceQueryResponse;
	client: {
		parameters: Partial<Parameters<GetServiceClient>[0]>;
		return: Awaited<ReturnType<GetServiceClient>>;
	};
};
export const getServiceQueryKey = (id: GetServicePathParams['id']) =>
	[{ url: '/api/services/:id', params: { id: id } }] as const;
export type GetServiceQueryKey = ReturnType<typeof getServiceQueryKey>;
export function getServiceQueryOptions(
	id: GetServicePathParams['id'],
	options: GetService['client']['parameters'] = {},
) {
	const queryKey = getServiceQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetService['data'], GetService['error']>({
				method: 'get',
				url: `/api/services/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретного сервиса по идентификатору.
 * @summary Найти
 * @link /api/services/:id
 */
export function useGetService<
	TData = GetService['response'],
	TQueryData = GetService['response'],
	TQueryKey extends QueryKey = GetServiceQueryKey,
>(
	id: GetServicePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetService['response'],
				GetService['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetService['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetService['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getServiceQueryKey(id);
	const query = useQuery({
		...(getServiceQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetService['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
