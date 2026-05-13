import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCompanyLegalEntityPathParams,
	GetCompanyLegalEntityQueryResponse,
} from '../../types/legalEntities/GetCompanyLegalEntity';

type GetCompanyLegalEntityClient = typeof client<
	GetCompanyLegalEntityQueryResponse,
	Error,
	never
>;
type GetCompanyLegalEntity = {
	data: GetCompanyLegalEntityQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCompanyLegalEntityPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCompanyLegalEntityQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCompanyLegalEntityClient>[0]>;
		return: Awaited<ReturnType<GetCompanyLegalEntityClient>>;
	};
};
export const getCompanyLegalEntityQueryKey = (
	id: GetCompanyLegalEntityPathParams['id'],
) => [{ url: '/api/legal-entities/:id', params: { id: id } }] as const;
export type GetCompanyLegalEntityQueryKey = ReturnType<
	typeof getCompanyLegalEntityQueryKey
>;
export function getCompanyLegalEntityQueryOptions(
	id: GetCompanyLegalEntityPathParams['id'],
	options: GetCompanyLegalEntity['client']['parameters'] = {},
) {
	const queryKey = getCompanyLegalEntityQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCompanyLegalEntity['data'],
				GetCompanyLegalEntity['error']
			>({
				method: 'get',
				url: `/api/legal-entities/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретное юридическое лицо компании по идентификатору.
 * @summary Найти
 * @link /api/legal-entities/:id
 */
export function useGetCompanyLegalEntity<
	TData = GetCompanyLegalEntity['response'],
	TQueryData = GetCompanyLegalEntity['response'],
	TQueryKey extends QueryKey = GetCompanyLegalEntityQueryKey,
>(
	id: GetCompanyLegalEntityPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCompanyLegalEntity['response'],
				GetCompanyLegalEntity['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCompanyLegalEntity['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCompanyLegalEntity['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCompanyLegalEntityQueryKey(id);
	const query = useQuery({
		...(getCompanyLegalEntityQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCompanyLegalEntity['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
