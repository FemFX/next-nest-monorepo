import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectSpecificationLineOptionsQueryParams,
	GetProjectSpecificationLineOptionsQueryResponse,
} from '../../types/projectSpecificationLines/GetProjectSpecificationLineOptions';

type GetProjectSpecificationLineOptionsClient = typeof client<
	GetProjectSpecificationLineOptionsQueryResponse,
	Error,
	never
>;
type GetProjectSpecificationLineOptions = {
	data: GetProjectSpecificationLineOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectSpecificationLineOptionsQueryParams;
	headerParams: never;
	response: GetProjectSpecificationLineOptionsQueryResponse;
	client: {
		parameters: Partial<
			Parameters<GetProjectSpecificationLineOptionsClient>[0]
		>;
		return: Awaited<ReturnType<GetProjectSpecificationLineOptionsClient>>;
	};
};
export const getProjectSpecificationLineOptionsQueryKey = (
	params?: GetProjectSpecificationLineOptions['queryParams'],
) =>
	[
		{ url: '/api/project-specification-lines/options' },
		...(params ? [params] : []),
	] as const;
export type GetProjectSpecificationLineOptionsQueryKey = ReturnType<
	typeof getProjectSpecificationLineOptionsQueryKey
>;
export function getProjectSpecificationLineOptionsQueryOptions(
	params?: GetProjectSpecificationLineOptions['queryParams'],
	options: GetProjectSpecificationLineOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectSpecificationLineOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectSpecificationLineOptions['data'],
				GetProjectSpecificationLineOptions['error']
			>({
				method: 'get',
				url: '/api/project-specification-lines/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/project-specification-lines/options
 */
export function useGetProjectSpecificationLineOptions<
	TData = GetProjectSpecificationLineOptions['response'],
	TQueryData = GetProjectSpecificationLineOptions['response'],
	TQueryKey extends QueryKey = GetProjectSpecificationLineOptionsQueryKey,
>(
	params?: GetProjectSpecificationLineOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectSpecificationLineOptions['response'],
				GetProjectSpecificationLineOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectSpecificationLineOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectSpecificationLineOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectSpecificationLineOptionsQueryKey(params);
	const query = useQuery({
		...(getProjectSpecificationLineOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectSpecificationLineOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
