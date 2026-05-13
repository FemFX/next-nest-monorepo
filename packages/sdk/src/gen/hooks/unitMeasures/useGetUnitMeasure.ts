import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetUnitMeasurePathParams,
	GetUnitMeasureQueryResponse,
} from '../../types/unitMeasures/GetUnitMeasure';

type GetUnitMeasureClient = typeof client<
	GetUnitMeasureQueryResponse,
	Error,
	never
>;
type GetUnitMeasure = {
	data: GetUnitMeasureQueryResponse;
	error: Error;
	request: never;
	pathParams: GetUnitMeasurePathParams;
	queryParams: never;
	headerParams: never;
	response: GetUnitMeasureQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUnitMeasureClient>[0]>;
		return: Awaited<ReturnType<GetUnitMeasureClient>>;
	};
};
export const getUnitMeasureQueryKey = (id: GetUnitMeasurePathParams['id']) =>
	[{ url: '/api/unit-measures/:id', params: { id: id } }] as const;
export type GetUnitMeasureQueryKey = ReturnType<typeof getUnitMeasureQueryKey>;
export function getUnitMeasureQueryOptions(
	id: GetUnitMeasurePathParams['id'],
	options: GetUnitMeasure['client']['parameters'] = {},
) {
	const queryKey = getUnitMeasureQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetUnitMeasure['data'], GetUnitMeasure['error']>(
				{
					method: 'get',
					url: `/api/unit-measures/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной единицы измерения по идентификатору.
 * @summary Найти
 * @link /api/unit-measures/:id
 */
export function useGetUnitMeasure<
	TData = GetUnitMeasure['response'],
	TQueryData = GetUnitMeasure['response'],
	TQueryKey extends QueryKey = GetUnitMeasureQueryKey,
>(
	id: GetUnitMeasurePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUnitMeasure['response'],
				GetUnitMeasure['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUnitMeasure['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUnitMeasure['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUnitMeasureQueryKey(id);
	const query = useQuery({
		...(getUnitMeasureQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUnitMeasure['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
