import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetUsersQueryParams,
	GetUsersQueryResponse,
} from '../../types/users/GetUsers';

type GetUsersClient = typeof client<GetUsersQueryResponse, Error, never>;
type GetUsers = {
	data: GetUsersQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetUsersQueryParams;
	headerParams: never;
	response: GetUsersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUsersClient>[0]>;
		return: Awaited<ReturnType<GetUsersClient>>;
	};
};
export const getUsersQueryKey = (params?: GetUsers['queryParams']) =>
	[{ url: '/api/users' }, ...(params ? [params] : [])] as const;
export type GetUsersQueryKey = ReturnType<typeof getUsersQueryKey>;
export function getUsersQueryOptions(
	params?: GetUsers['queryParams'],
	options: GetUsers['client']['parameters'] = {},
) {
	const queryKey = getUsersQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetUsers['data'], GetUsers['error']>({
				method: 'get',
				url: '/api/users',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка пользователей.
 * @summary Список
 * @link /api/users
 */
export function useGetUsers<
	TData = GetUsers['response'],
	TQueryData = GetUsers['response'],
	TQueryKey extends QueryKey = GetUsersQueryKey,
>(
	params?: GetUsers['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUsers['response'],
				GetUsers['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUsers['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUsers['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUsersQueryKey(params);
	const query = useQuery({
		...(getUsersQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUsers['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
