import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetCompanyLegalEntitiesQueryResponse } from '../../types/legalEntities/GetCompanyLegalEntities';

type GetCompanyLegalEntitiesClient = typeof client<
	GetCompanyLegalEntitiesQueryResponse,
	Error,
	never
>;
type GetCompanyLegalEntities = {
	data: GetCompanyLegalEntitiesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetCompanyLegalEntitiesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCompanyLegalEntitiesClient>[0]>;
		return: Awaited<ReturnType<GetCompanyLegalEntitiesClient>>;
	};
};
export const getCompanyLegalEntitiesQueryKey = () =>
	[{ url: '/api/legal-entities' }] as const;
export type GetCompanyLegalEntitiesQueryKey = ReturnType<
	typeof getCompanyLegalEntitiesQueryKey
>;
export function getCompanyLegalEntitiesQueryOptions(
	options: GetCompanyLegalEntities['client']['parameters'] = {},
) {
	const queryKey = getCompanyLegalEntitiesQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCompanyLegalEntities['data'],
				GetCompanyLegalEntities['error']
			>({
				method: 'get',
				url: '/api/legal-entities',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка юридических лиц компании.
 * @summary Список
 * @link /api/legal-entities
 */
export function useGetCompanyLegalEntities<
	TData = GetCompanyLegalEntities['response'],
	TQueryData = GetCompanyLegalEntities['response'],
	TQueryKey extends QueryKey = GetCompanyLegalEntitiesQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCompanyLegalEntities['response'],
				GetCompanyLegalEntities['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCompanyLegalEntities['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCompanyLegalEntities['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCompanyLegalEntitiesQueryKey();
	const query = useQuery({
		...(getCompanyLegalEntitiesQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCompanyLegalEntities['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
