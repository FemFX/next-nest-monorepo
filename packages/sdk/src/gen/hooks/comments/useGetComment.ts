import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCommentPathParams,
	GetCommentQueryResponse,
} from '../../types/comments/GetComment';

type GetCommentClient = typeof client<GetCommentQueryResponse, Error, never>;
type GetComment = {
	data: GetCommentQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCommentPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCommentQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCommentClient>[0]>;
		return: Awaited<ReturnType<GetCommentClient>>;
	};
};
export const getCommentQueryKey = (id: GetCommentPathParams['id']) =>
	[{ url: '/api/comments/:id', params: { id: id } }] as const;
export type GetCommentQueryKey = ReturnType<typeof getCommentQueryKey>;
export function getCommentQueryOptions(
	id: GetCommentPathParams['id'],
	options: GetComment['client']['parameters'] = {},
) {
	const queryKey = getCommentQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetComment['data'], GetComment['error']>({
				method: 'get',
				url: `/api/comments/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/comments/:id
 */
export function useGetComment<
	TData = GetComment['response'],
	TQueryData = GetComment['response'],
	TQueryKey extends QueryKey = GetCommentQueryKey,
>(
	id: GetCommentPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetComment['response'],
				GetComment['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetComment['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetComment['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCommentQueryKey(id);
	const query = useQuery({
		...(getCommentQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetComment['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
