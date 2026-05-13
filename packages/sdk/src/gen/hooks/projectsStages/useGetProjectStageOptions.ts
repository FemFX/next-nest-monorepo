import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectStageOptionsQueryParams,
	GetProjectStageOptionsQueryResponse,
} from '../../types/projectsStages/GetProjectStageOptions';

type GetProjectStageOptionsClient = typeof client<
	GetProjectStageOptionsQueryResponse,
	Error,
	never
>;
type GetProjectStageOptions = {
	data: GetProjectStageOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectStageOptionsQueryParams;
	headerParams: never;
	response: GetProjectStageOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectStageOptionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectStageOptionsClient>>;
	};
};
export const getProjectStageOptionsQueryKey = (
	params?: GetProjectStageOptions['queryParams'],
) =>
	[
		{ url: '/api/project-stages/options' },
		...(params ? [params] : []),
	] as const;
export type GetProjectStageOptionsQueryKey = ReturnType<
	typeof getProjectStageOptionsQueryKey
>;
export function getProjectStageOptionsQueryOptions(
	params?: GetProjectStageOptions['queryParams'],
	options: GetProjectStageOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectStageOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectStageOptions['data'],
				GetProjectStageOptions['error']
			>({
				method: 'get',
				url: '/api/project-stages/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/project-stages/options
 */
export function useGetProjectStageOptions<
	TData = GetProjectStageOptions['response'],
	TQueryData = GetProjectStageOptions['response'],
	TQueryKey extends QueryKey = GetProjectStageOptionsQueryKey,
>(
	params?: GetProjectStageOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectStageOptions['response'],
				GetProjectStageOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectStageOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectStageOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectStageOptionsQueryKey(params);
	const query = useQuery({
		...(getProjectStageOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectStageOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
