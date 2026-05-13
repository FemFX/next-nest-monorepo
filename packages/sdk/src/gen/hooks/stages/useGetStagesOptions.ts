import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetStagesOptionsQueryResponse } from '../../types/stages/GetStagesOptions';

type GetStagesOptionsClient = typeof client<
	GetStagesOptionsQueryResponse,
	Error,
	never
>;
type GetStagesOptions = {
	data: GetStagesOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetStagesOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStagesOptionsClient>[0]>;
		return: Awaited<ReturnType<GetStagesOptionsClient>>;
	};
};
export const getStagesOptionsQueryKey = () =>
	[{ url: '/api/stages/options' }] as const;
export type GetStagesOptionsQueryKey = ReturnType<
	typeof getStagesOptionsQueryKey
>;
export function getStagesOptionsQueryOptions(
	options: GetStagesOptions['client']['parameters'] = {},
) {
	const queryKey = getStagesOptionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetStagesOptions['data'],
				GetStagesOptions['error']
			>({
				method: 'get',
				url: '/api/stages/options',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/stages/options
 */
export function useGetStagesOptions<
	TData = GetStagesOptions['response'],
	TQueryData = GetStagesOptions['response'],
	TQueryKey extends QueryKey = GetStagesOptionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStagesOptions['response'],
				GetStagesOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStagesOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStagesOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStagesOptionsQueryKey();
	const query = useQuery({
		...(getStagesOptionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStagesOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
