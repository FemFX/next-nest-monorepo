import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetOutcomesQueryParams,
	GetOutcomesQueryResponse,
} from '../../types/finances/GetOutcomes';

type GetOutcomesClient = typeof client<GetOutcomesQueryResponse, Error, never>;
type GetOutcomes = {
	data: GetOutcomesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetOutcomesQueryParams;
	headerParams: never;
	response: GetOutcomesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetOutcomesClient>[0]>;
		return: Awaited<ReturnType<GetOutcomesClient>>;
	};
};
export const getOutcomesQueryKey = (params?: GetOutcomes['queryParams']) =>
	[{ url: '/api/finances/outcomes' }, ...(params ? [params] : [])] as const;
export type GetOutcomesQueryKey = ReturnType<typeof getOutcomesQueryKey>;
export function getOutcomesQueryOptions(
	params?: GetOutcomes['queryParams'],
	options: GetOutcomes['client']['parameters'] = {},
) {
	const queryKey = getOutcomesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetOutcomes['data'], GetOutcomes['error']>({
				method: 'get',
				url: '/api/finances/outcomes',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Расходы
 * @link /api/finances/outcomes
 */
export function useGetOutcomes<
	TData = GetOutcomes['response'],
	TQueryData = GetOutcomes['response'],
	TQueryKey extends QueryKey = GetOutcomesQueryKey,
>(
	params?: GetOutcomes['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetOutcomes['response'],
				GetOutcomes['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetOutcomes['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetOutcomes['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getOutcomesQueryKey(params);
	const query = useQuery({
		...(getOutcomesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetOutcomes['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
