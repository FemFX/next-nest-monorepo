import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetCompanyLegalEntityOptionsQueryResponse } from '../../types/legalEntities/GetCompanyLegalEntityOptions';

type GetCompanyLegalEntityOptionsClient = typeof client<
	GetCompanyLegalEntityOptionsQueryResponse,
	Error,
	never
>;
type GetCompanyLegalEntityOptions = {
	data: GetCompanyLegalEntityOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetCompanyLegalEntityOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCompanyLegalEntityOptionsClient>[0]>;
		return: Awaited<ReturnType<GetCompanyLegalEntityOptionsClient>>;
	};
};
export const getCompanyLegalEntityOptionsQueryKey = () =>
	[{ url: '/api/legal-entities/options' }] as const;
export type GetCompanyLegalEntityOptionsQueryKey = ReturnType<
	typeof getCompanyLegalEntityOptionsQueryKey
>;
export function getCompanyLegalEntityOptionsQueryOptions(
	options: GetCompanyLegalEntityOptions['client']['parameters'] = {},
) {
	const queryKey = getCompanyLegalEntityOptionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCompanyLegalEntityOptions['data'],
				GetCompanyLegalEntityOptions['error']
			>({
				method: 'get',
				url: '/api/legal-entities/options',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение юридических лиц компании в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/legal-entities/options
 */
export function useGetCompanyLegalEntityOptions<
	TData = GetCompanyLegalEntityOptions['response'],
	TQueryData = GetCompanyLegalEntityOptions['response'],
	TQueryKey extends QueryKey = GetCompanyLegalEntityOptionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCompanyLegalEntityOptions['response'],
				GetCompanyLegalEntityOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCompanyLegalEntityOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCompanyLegalEntityOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getCompanyLegalEntityOptionsQueryKey();
	const query = useQuery({
		...(getCompanyLegalEntityOptionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCompanyLegalEntityOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
