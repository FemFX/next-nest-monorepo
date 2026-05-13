import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetStagesQueryResponse } from '../../types/stages/GetStages';

type GetStagesClient = typeof client<GetStagesQueryResponse, Error, never>;
type GetStages = {
	data: GetStagesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetStagesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStagesClient>[0]>;
		return: Awaited<ReturnType<GetStagesClient>>;
	};
};
export const getStagesQueryKey = () => [{ url: '/api/stages' }] as const;
export type GetStagesQueryKey = ReturnType<typeof getStagesQueryKey>;
export function getStagesQueryOptions(
	options: GetStages['client']['parameters'] = {},
) {
	const queryKey = getStagesQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetStages['data'], GetStages['error']>({
				method: 'get',
				url: '/api/stages',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/stages
 */
export function useGetStages<
	TData = GetStages['response'],
	TQueryData = GetStages['response'],
	TQueryKey extends QueryKey = GetStagesQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStages['response'],
				GetStages['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStages['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStages['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStagesQueryKey();
	const query = useQuery({
		...(getStagesQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStages['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
