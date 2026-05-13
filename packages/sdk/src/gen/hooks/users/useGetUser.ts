import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetUserPathParams,
	GetUserQueryResponse,
} from '../../types/users/GetUser';

type GetUserClient = typeof client<GetUserQueryResponse, Error, never>;
type GetUser = {
	data: GetUserQueryResponse;
	error: Error;
	request: never;
	pathParams: GetUserPathParams;
	queryParams: never;
	headerParams: never;
	response: GetUserQueryResponse;
	client: {
		parameters: Partial<Parameters<GetUserClient>[0]>;
		return: Awaited<ReturnType<GetUserClient>>;
	};
};
export const getUserQueryKey = (id: GetUserPathParams['id']) =>
	[{ url: '/api/users/:id', params: { id: id } }] as const;
export type GetUserQueryKey = ReturnType<typeof getUserQueryKey>;
export function getUserQueryOptions(
	id: GetUserPathParams['id'],
	options: GetUser['client']['parameters'] = {},
) {
	const queryKey = getUserQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetUser['data'], GetUser['error']>({
				method: 'get',
				url: `/api/users/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретного пользователя по идентификатору.
 * @summary Найти
 * @link /api/users/:id
 */
export function useGetUser<
	TData = GetUser['response'],
	TQueryData = GetUser['response'],
	TQueryKey extends QueryKey = GetUserQueryKey,
>(
	id: GetUserPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetUser['response'],
				GetUser['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetUser['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetUser['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getUserQueryKey(id);
	const query = useQuery({
		...(getUserQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetUser['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
