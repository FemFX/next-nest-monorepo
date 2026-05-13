import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetUnitMeasuresOptionsQueryResponse } from '../../types/unitMeasures/GetUnitMeasuresOptions';

type GetUnitMeasuresOptionsClient = typeof client<
	GetUnitMeasuresOptionsQueryResponse,
	Error,
	never
>;
type GetUnitMeasuresOptions = {
	data: GetUnitMeasuresOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetUnitMeasuresOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUnitMeasuresOptionsClient>[0]>;
		return: Awaited<ReturnType<GetUnitMeasuresOptionsClient>>;
	};
};
export const getUnitMeasuresOptionsQueryKey = () =>
	[{ url: '/api/unit-measures/options' }] as const;
export type GetUnitMeasuresOptionsQueryKey = ReturnType<
	typeof getUnitMeasuresOptionsQueryKey
>;
export function getUnitMeasuresOptionsQueryOptions(
	options: GetUnitMeasuresOptions['client']['parameters'] = {},
) {
	const queryKey = getUnitMeasuresOptionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetUnitMeasuresOptions['data'],
				GetUnitMeasuresOptions['error']
			>({
				method: 'get',
				url: '/api/unit-measures/options',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение единиц измерения в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/unit-measures/options
 */
export function useGetUnitMeasuresOptions<
	TData = GetUnitMeasuresOptions['response'],
	TQueryData = GetUnitMeasuresOptions['response'],
	TQueryKey extends QueryKey = GetUnitMeasuresOptionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUnitMeasuresOptions['response'],
				GetUnitMeasuresOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUnitMeasuresOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUnitMeasuresOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUnitMeasuresOptionsQueryKey();
	const query = useQuery({
		...(getUnitMeasuresOptionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUnitMeasuresOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
