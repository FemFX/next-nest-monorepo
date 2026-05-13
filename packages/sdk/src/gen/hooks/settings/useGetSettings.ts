import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetSettingsQueryResponse } from '../../types/settings/GetSettings';

type GetSettingsClient = typeof client<GetSettingsQueryResponse, Error, never>;
type GetSettings = {
	data: GetSettingsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetSettingsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSettingsClient>[0]>;
		return: Awaited<ReturnType<GetSettingsClient>>;
	};
};
export const getSettingsQueryKey = () => [{ url: '/api/settings' }] as const;
export type GetSettingsQueryKey = ReturnType<typeof getSettingsQueryKey>;
export function getSettingsQueryOptions(
	options: GetSettings['client']['parameters'] = {},
) {
	const queryKey = getSettingsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetSettings['data'], GetSettings['error']>({
				method: 'get',
				url: '/api/settings',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/settings
 */
export function useGetSettings<
	TData = GetSettings['response'],
	TQueryData = GetSettings['response'],
	TQueryKey extends QueryKey = GetSettingsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSettings['response'],
				GetSettings['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSettings['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSettings['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSettingsQueryKey();
	const query = useQuery({
		...(getSettingsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSettings['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
