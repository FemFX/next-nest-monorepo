import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetProjectLabelsQueryResponse } from '../../types/projectLabels/GetProjectLabels';

type GetProjectLabelsClient = typeof client<
	GetProjectLabelsQueryResponse,
	Error,
	never
>;
type GetProjectLabels = {
	data: GetProjectLabelsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetProjectLabelsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectLabelsClient>[0]>;
		return: Awaited<ReturnType<GetProjectLabelsClient>>;
	};
};
export const getProjectLabelsQueryKey = () =>
	[{ url: '/api/project-labels' }] as const;
export type GetProjectLabelsQueryKey = ReturnType<
	typeof getProjectLabelsQueryKey
>;
export function getProjectLabelsQueryOptions(
	options: GetProjectLabels['client']['parameters'] = {},
) {
	const queryKey = getProjectLabelsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectLabels['data'],
				GetProjectLabels['error']
			>({
				method: 'get',
				url: '/api/project-labels',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-labels
 */
export function useGetProjectLabels<
	TData = GetProjectLabels['response'],
	TQueryData = GetProjectLabels['response'],
	TQueryKey extends QueryKey = GetProjectLabelsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectLabels['response'],
				GetProjectLabels['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectLabels['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectLabels['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectLabelsQueryKey();
	const query = useQuery({
		...(getProjectLabelsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectLabels['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
