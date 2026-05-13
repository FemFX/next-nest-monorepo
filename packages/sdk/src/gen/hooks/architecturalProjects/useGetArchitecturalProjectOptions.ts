import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetArchitecturalProjectOptionsQueryParams,
	GetArchitecturalProjectOptionsQueryResponse,
} from '../../types/architecturalProjects/GetArchitecturalProjectOptions';

type GetArchitecturalProjectOptionsClient = typeof client<
	GetArchitecturalProjectOptionsQueryResponse,
	Error,
	never
>;
type GetArchitecturalProjectOptions = {
	data: GetArchitecturalProjectOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetArchitecturalProjectOptionsQueryParams;
	headerParams: never;
	response: GetArchitecturalProjectOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetArchitecturalProjectOptionsClient>[0]>;
		return: Awaited<ReturnType<GetArchitecturalProjectOptionsClient>>;
	};
};
export const getArchitecturalProjectOptionsQueryKey = (
	params?: GetArchitecturalProjectOptions['queryParams'],
) =>
	[
		{ url: '/api/architectural-projects/options' },
		...(params ? [params] : []),
	] as const;
export type GetArchitecturalProjectOptionsQueryKey = ReturnType<
	typeof getArchitecturalProjectOptionsQueryKey
>;
export function getArchitecturalProjectOptionsQueryOptions(
	params?: GetArchitecturalProjectOptions['queryParams'],
	options: GetArchitecturalProjectOptions['client']['parameters'] = {},
) {
	const queryKey = getArchitecturalProjectOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetArchitecturalProjectOptions['data'],
				GetArchitecturalProjectOptions['error']
			>({
				method: 'get',
				url: '/api/architectural-projects/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/architectural-projects/options
 */
export function useGetArchitecturalProjectOptions<
	TData = GetArchitecturalProjectOptions['response'],
	TQueryData = GetArchitecturalProjectOptions['response'],
	TQueryKey extends QueryKey = GetArchitecturalProjectOptionsQueryKey,
>(
	params?: GetArchitecturalProjectOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetArchitecturalProjectOptions['response'],
				GetArchitecturalProjectOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetArchitecturalProjectOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetArchitecturalProjectOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getArchitecturalProjectOptionsQueryKey(params);
	const query = useQuery({
		...(getArchitecturalProjectOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetArchitecturalProjectOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
