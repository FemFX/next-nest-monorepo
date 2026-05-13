import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAgreementPathParams,
	GetProjectAgreementQueryResponse,
} from '../../types/projectAgreements/GetProjectAgreement';

type GetProjectAgreementClient = typeof client<
	GetProjectAgreementQueryResponse,
	Error,
	never
>;
type GetProjectAgreement = {
	data: GetProjectAgreementQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectAgreementPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectAgreementQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectAgreementClient>[0]>;
		return: Awaited<ReturnType<GetProjectAgreementClient>>;
	};
};
export const getProjectAgreementQueryKey = (
	id: GetProjectAgreementPathParams['id'],
) =>
	[
		{ url: '/api/project-additional-agreements/:id', params: { id: id } },
	] as const;
export type GetProjectAgreementQueryKey = ReturnType<
	typeof getProjectAgreementQueryKey
>;
export function getProjectAgreementQueryOptions(
	id: GetProjectAgreementPathParams['id'],
	options: GetProjectAgreement['client']['parameters'] = {},
) {
	const queryKey = getProjectAgreementQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAgreement['data'],
				GetProjectAgreement['error']
			>({
				method: 'get',
				url: `/api/project-additional-agreements/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-additional-agreements/:id
 */
export function useGetProjectAgreement<
	TData = GetProjectAgreement['response'],
	TQueryData = GetProjectAgreement['response'],
	TQueryKey extends QueryKey = GetProjectAgreementQueryKey,
>(
	id: GetProjectAgreementPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAgreement['response'],
				GetProjectAgreement['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAgreement['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAgreement['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectAgreementQueryKey(id);
	const query = useQuery({
		...(getProjectAgreementQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectAgreement['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
