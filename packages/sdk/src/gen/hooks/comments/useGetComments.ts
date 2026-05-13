import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCommentsQueryParams,
	GetCommentsQueryResponse,
} from '../../types/comments/GetComments';

type GetCommentsClient = typeof client<GetCommentsQueryResponse, Error, never>;
type GetComments = {
	data: GetCommentsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetCommentsQueryParams;
	headerParams: never;
	response: GetCommentsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCommentsClient>[0]>;
		return: Awaited<ReturnType<GetCommentsClient>>;
	};
};
export const getCommentsQueryKey = (params?: GetComments['queryParams']) =>
	[{ url: '/api/comments' }, ...(params ? [params] : [])] as const;
export type GetCommentsQueryKey = ReturnType<typeof getCommentsQueryKey>;
export function getCommentsQueryOptions(
	params?: GetComments['queryParams'],
	options: GetComments['client']['parameters'] = {},
) {
	const queryKey = getCommentsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetComments['data'], GetComments['error']>({
				method: 'get',
				url: '/api/comments',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/comments
 */
export function useGetComments<
	TData = GetComments['response'],
	TQueryData = GetComments['response'],
	TQueryKey extends QueryKey = GetCommentsQueryKey,
>(
	params?: GetComments['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetComments['response'],
				GetComments['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetComments['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetComments['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCommentsQueryKey(params);
	const query = useQuery({
		...(getCommentsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetComments['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
