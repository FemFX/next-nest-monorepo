import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectMediaQueryParams,
	GetProjectMediaQueryResponse,
} from '../../types/projectMedia/GetProjectMedia';

type GetProjectMediaClient = typeof client<
	GetProjectMediaQueryResponse,
	Error,
	never
>;
type GetProjectMedia = {
	data: GetProjectMediaQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectMediaQueryParams;
	headerParams: never;
	response: GetProjectMediaQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectMediaClient>[0]>;
		return: Awaited<ReturnType<GetProjectMediaClient>>;
	};
};
export const getProjectMediaQueryKey = (
	params?: GetProjectMedia['queryParams'],
) =>
	[{ url: '/api/project-media-files' }, ...(params ? [params] : [])] as const;
export type GetProjectMediaQueryKey = ReturnType<
	typeof getProjectMediaQueryKey
>;
export function getProjectMediaQueryOptions(
	params?: GetProjectMedia['queryParams'],
	options: GetProjectMedia['client']['parameters'] = {},
) {
	const queryKey = getProjectMediaQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectMedia['data'],
				GetProjectMedia['error']
			>({
				method: 'get',
				url: '/api/project-media-files',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-media-files
 */
export function useGetProjectMedia<
	TData = GetProjectMedia['response'],
	TQueryData = GetProjectMedia['response'],
	TQueryKey extends QueryKey = GetProjectMediaQueryKey,
>(
	params?: GetProjectMedia['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectMedia['response'],
				GetProjectMedia['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectMedia['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectMedia['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectMediaQueryKey(params);
	const query = useQuery({
		...(getProjectMediaQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectMedia['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
