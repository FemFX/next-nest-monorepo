import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTopProjectByOutcomeQueryResponse } from '../../types/projects/GetTopProjectByOutcome';

type GetTopProjectByOutcomeClient = typeof client<
	GetTopProjectByOutcomeQueryResponse,
	Error,
	never
>;
type GetTopProjectByOutcome = {
	data: GetTopProjectByOutcomeQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTopProjectByOutcomeQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTopProjectByOutcomeClient>[0]>;
		return: Awaited<ReturnType<GetTopProjectByOutcomeClient>>;
	};
};
export const getTopProjectByOutcomeQueryKey = () =>
	[{ url: '/api/projects/finances/top-by-outcome' }] as const;
export type GetTopProjectByOutcomeQueryKey = ReturnType<
	typeof getTopProjectByOutcomeQueryKey
>;
export function getTopProjectByOutcomeQueryOptions(
	options: GetTopProjectByOutcome['client']['parameters'] = {},
) {
	const queryKey = getTopProjectByOutcomeQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTopProjectByOutcome['data'],
				GetTopProjectByOutcome['error']
			>({
				method: 'get',
				url: '/api/projects/finances/top-by-outcome',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Топ проектов по расходам
 * @link /api/projects/finances/top-by-outcome
 */
export function useGetTopProjectByOutcome<
	TData = GetTopProjectByOutcome['response'],
	TQueryData = GetTopProjectByOutcome['response'],
	TQueryKey extends QueryKey = GetTopProjectByOutcomeQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTopProjectByOutcome['response'],
				GetTopProjectByOutcome['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTopProjectByOutcome['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTopProjectByOutcome['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTopProjectByOutcomeQueryKey();
	const query = useQuery({
		...(getTopProjectByOutcomeQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTopProjectByOutcome['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
