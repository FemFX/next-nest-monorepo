import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetUsersOptionsQueryParams,
	GetUsersOptionsQueryResponse,
} from '../../types/users/GetUsersOptions';

type GetUsersOptionsClient = typeof client<
	GetUsersOptionsQueryResponse,
	Error,
	never
>;
type GetUsersOptions = {
	data: GetUsersOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetUsersOptionsQueryParams;
	headerParams: never;
	response: GetUsersOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUsersOptionsClient>[0]>;
		return: Awaited<ReturnType<GetUsersOptionsClient>>;
	};
};
export const getUsersOptionsQueryKey = (
	params?: GetUsersOptions['queryParams'],
) => [{ url: '/api/users/options' }, ...(params ? [params] : [])] as const;
export type GetUsersOptionsQueryKey = ReturnType<
	typeof getUsersOptionsQueryKey
>;
export function getUsersOptionsQueryOptions(
	params?: GetUsersOptions['queryParams'],
	options: GetUsersOptions['client']['parameters'] = {},
) {
	const queryKey = getUsersOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetUsersOptions['data'],
				GetUsersOptions['error']
			>({
				method: 'get',
				url: '/api/users/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение пользователей в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/users/options
 */
export function useGetUsersOptions<
	TData = GetUsersOptions['response'],
	TQueryData = GetUsersOptions['response'],
	TQueryKey extends QueryKey = GetUsersOptionsQueryKey,
>(
	params?: GetUsersOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUsersOptions['response'],
				GetUsersOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUsersOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUsersOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUsersOptionsQueryKey(params);
	const query = useQuery({
		...(getUsersOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUsersOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
