import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSettingPathParams,
	GetSettingQueryResponse,
} from '../../types/settings/GetSetting';

type GetSettingClient = typeof client<GetSettingQueryResponse, Error, never>;
type GetSetting = {
	data: GetSettingQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSettingPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSettingQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSettingClient>[0]>;
		return: Awaited<ReturnType<GetSettingClient>>;
	};
};
export const getSettingQueryKey = (key: GetSettingPathParams['key']) =>
	[{ url: '/api/settings/:key', params: { key: key } }] as const;
export type GetSettingQueryKey = ReturnType<typeof getSettingQueryKey>;
export function getSettingQueryOptions(
	key: GetSettingPathParams['key'],
	options: GetSetting['client']['parameters'] = {},
) {
	const queryKey = getSettingQueryKey(key);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetSetting['data'], GetSetting['error']>({
				method: 'get',
				url: `/api/settings/${key}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/settings/:key
 */
export function useGetSetting<
	TData = GetSetting['response'],
	TQueryData = GetSetting['response'],
	TQueryKey extends QueryKey = GetSettingQueryKey,
>(
	key: GetSettingPathParams['key'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSetting['response'],
				GetSetting['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSetting['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSetting['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSettingQueryKey(key);
	const query = useQuery({
		...(getSettingQueryOptions(
			key,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSetting['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
