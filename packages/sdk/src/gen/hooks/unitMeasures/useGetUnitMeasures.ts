import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetUnitMeasuresQueryResponse } from '../../types/unitMeasures/GetUnitMeasures';

type GetUnitMeasuresClient = typeof client<
	GetUnitMeasuresQueryResponse,
	Error,
	never
>;
type GetUnitMeasures = {
	data: GetUnitMeasuresQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetUnitMeasuresQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUnitMeasuresClient>[0]>;
		return: Awaited<ReturnType<GetUnitMeasuresClient>>;
	};
};
export const getUnitMeasuresQueryKey = () =>
	[{ url: '/api/unit-measures' }] as const;
export type GetUnitMeasuresQueryKey = ReturnType<
	typeof getUnitMeasuresQueryKey
>;
export function getUnitMeasuresQueryOptions(
	options: GetUnitMeasures['client']['parameters'] = {},
) {
	const queryKey = getUnitMeasuresQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetUnitMeasures['data'],
				GetUnitMeasures['error']
			>({
				method: 'get',
				url: '/api/unit-measures',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка единиц измерения.
 * @summary Список
 * @link /api/unit-measures
 */
export function useGetUnitMeasures<
	TData = GetUnitMeasures['response'],
	TQueryData = GetUnitMeasures['response'],
	TQueryKey extends QueryKey = GetUnitMeasuresQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUnitMeasures['response'],
				GetUnitMeasures['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUnitMeasures['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUnitMeasures['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUnitMeasuresQueryKey();
	const query = useQuery({
		...(getUnitMeasuresQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUnitMeasures['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
