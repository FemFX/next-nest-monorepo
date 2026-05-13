import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAgreementOnSpecificationLinesPathParams,
	GetProjectAgreementOnSpecificationLinesQueryResponse,
} from '../../types/projectAgreementsOnSpecificationLines/GetProjectAgreementOnSpecificationLines';

type GetProjectAgreementOnSpecificationLinesClient = typeof client<
	GetProjectAgreementOnSpecificationLinesQueryResponse,
	Error,
	never
>;
type GetProjectAgreementOnSpecificationLines = {
	data: GetProjectAgreementOnSpecificationLinesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectAgreementOnSpecificationLinesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectAgreementOnSpecificationLinesQueryResponse;
	client: {
		parameters: Partial<
			Parameters<GetProjectAgreementOnSpecificationLinesClient>[0]
		>;
		return: Awaited<ReturnType<GetProjectAgreementOnSpecificationLinesClient>>;
	};
};
export const getProjectAgreementOnSpecificationLinesQueryKey = (
	agreementId: GetProjectAgreementOnSpecificationLinesPathParams['agreementId'],
) =>
	[
		{
			url: '/api/project-agreements/:agreementId/specification-lines',
			params: { agreementId: agreementId },
		},
	] as const;
export type GetProjectAgreementOnSpecificationLinesQueryKey = ReturnType<
	typeof getProjectAgreementOnSpecificationLinesQueryKey
>;
export function getProjectAgreementOnSpecificationLinesQueryOptions(
	agreementId: GetProjectAgreementOnSpecificationLinesPathParams['agreementId'],
	options: GetProjectAgreementOnSpecificationLines['client']['parameters'] = {},
) {
	const queryKey = getProjectAgreementOnSpecificationLinesQueryKey(agreementId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAgreementOnSpecificationLines['data'],
				GetProjectAgreementOnSpecificationLines['error']
			>({
				method: 'get',
				url: `/api/project-agreements/${agreementId}/specification-lines`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-agreements/:agreementId/specification-lines
 */
export function useGetProjectAgreementOnSpecificationLines<
	TData = GetProjectAgreementOnSpecificationLines['response'],
	TQueryData = GetProjectAgreementOnSpecificationLines['response'],
	TQueryKey extends QueryKey = GetProjectAgreementOnSpecificationLinesQueryKey,
>(
	agreementId: GetProjectAgreementOnSpecificationLinesPathParams['agreementId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAgreementOnSpecificationLines['response'],
				GetProjectAgreementOnSpecificationLines['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAgreementOnSpecificationLines['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAgreementOnSpecificationLines['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectAgreementOnSpecificationLinesQueryKey(agreementId);
	const query = useQuery({
		...(getProjectAgreementOnSpecificationLinesQueryOptions(
			agreementId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<
		TData,
		GetProjectAgreementOnSpecificationLines['error']
	> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
