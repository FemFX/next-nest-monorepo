import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { HealthQueryResponse } from '../../types/app/Health';

type HealthClient = typeof client<HealthQueryResponse, Error, never>;
type Health = {
	data: HealthQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: HealthQueryResponse;
	client: {
		parameters: Partial<Parameters<HealthClient>[0]>;
		return: Awaited<ReturnType<HealthClient>>;
	};
};
export const healthQueryKey = () => [{ url: '/api/health' }] as const;
export type HealthQueryKey = ReturnType<typeof healthQueryKey>;
export function healthQueryOptions(
	options: Health['client']['parameters'] = {},
) {
	const queryKey = healthQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<Health['data'], Health['error']>({
				method: 'get',
				url: '/api/health',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Статус
 * @link /api/health
 */
export function useHealth<
	TData = Health['response'],
	TQueryData = Health['response'],
	TQueryKey extends QueryKey = HealthQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				Health['response'],
				Health['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: Health['client']['parameters'];
	} = {},
): UseQueryResult<TData, Health['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? healthQueryKey();
	const query = useQuery({
		...(healthQueryOptions(clientOptions) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, Health['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
