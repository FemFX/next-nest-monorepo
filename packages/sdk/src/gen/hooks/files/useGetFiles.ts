import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFilesQueryParams,
	GetFilesQueryResponse,
} from '../../types/files/GetFiles';

type GetFilesClient = typeof client<GetFilesQueryResponse, Error, never>;
type GetFiles = {
	data: GetFilesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFilesQueryParams;
	headerParams: never;
	response: GetFilesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFilesClient>[0]>;
		return: Awaited<ReturnType<GetFilesClient>>;
	};
};
export const getFilesQueryKey = (params?: GetFiles['queryParams']) =>
	[{ url: '/api/files' }, ...(params ? [params] : [])] as const;
export type GetFilesQueryKey = ReturnType<typeof getFilesQueryKey>;
export function getFilesQueryOptions(
	params?: GetFiles['queryParams'],
	options: GetFiles['client']['parameters'] = {},
) {
	const queryKey = getFilesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetFiles['data'], GetFiles['error']>({
				method: 'get',
				url: '/api/files',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/files
 */
export function useGetFiles<
	TData = GetFiles['response'],
	TQueryData = GetFiles['response'],
	TQueryKey extends QueryKey = GetFilesQueryKey,
>(
	params?: GetFiles['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFiles['response'],
				GetFiles['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFiles['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFiles['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFilesQueryKey(params);
	const query = useQuery({
		...(getFilesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFiles['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
