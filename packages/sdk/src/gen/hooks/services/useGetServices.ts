import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetServicesQueryResponse } from '../../types/services/GetServices';

type GetServicesClient = typeof client<GetServicesQueryResponse, Error, never>;
type GetServices = {
	data: GetServicesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetServicesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetServicesClient>[0]>;
		return: Awaited<ReturnType<GetServicesClient>>;
	};
};
export const getServicesQueryKey = () => [{ url: '/api/services' }] as const;
export type GetServicesQueryKey = ReturnType<typeof getServicesQueryKey>;
export function getServicesQueryOptions(
	options: GetServices['client']['parameters'] = {},
) {
	const queryKey = getServicesQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetServices['data'], GetServices['error']>({
				method: 'get',
				url: '/api/services',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение сервисов измерения в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/services
 */
export function useGetServices<
	TData = GetServices['response'],
	TQueryData = GetServices['response'],
	TQueryKey extends QueryKey = GetServicesQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetServices['response'],
				GetServices['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetServices['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetServices['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getServicesQueryKey();
	const query = useQuery({
		...(getServicesQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetServices['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
