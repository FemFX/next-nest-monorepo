import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAgreementOnSpecificationLinePathParams,
	GetProjectAgreementOnSpecificationLineQueryResponse,
} from '../../types/projectAgreementsOnSpecificationLines/GetProjectAgreementOnSpecificationLine';

type GetProjectAgreementOnSpecificationLineClient = typeof client<
	GetProjectAgreementOnSpecificationLineQueryResponse,
	Error,
	never
>;
type GetProjectAgreementOnSpecificationLine = {
	data: GetProjectAgreementOnSpecificationLineQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectAgreementOnSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectAgreementOnSpecificationLineQueryResponse;
	client: {
		parameters: Partial<
			Parameters<GetProjectAgreementOnSpecificationLineClient>[0]
		>;
		return: Awaited<ReturnType<GetProjectAgreementOnSpecificationLineClient>>;
	};
};
export const getProjectAgreementOnSpecificationLineQueryKey = (
	lineId: GetProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: GetProjectAgreementOnSpecificationLinePathParams['agreementId'],
) =>
	[
		{
			url: '/api/project-agreements/:agreementId/specification-lines/:lineId',
			params: { agreementId: agreementId, lineId: lineId },
		},
	] as const;
export type GetProjectAgreementOnSpecificationLineQueryKey = ReturnType<
	typeof getProjectAgreementOnSpecificationLineQueryKey
>;
export function getProjectAgreementOnSpecificationLineQueryOptions(
	lineId: GetProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: GetProjectAgreementOnSpecificationLinePathParams['agreementId'],
	options: GetProjectAgreementOnSpecificationLine['client']['parameters'] = {},
) {
	const queryKey = getProjectAgreementOnSpecificationLineQueryKey(
		lineId,
		agreementId,
	);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAgreementOnSpecificationLine['data'],
				GetProjectAgreementOnSpecificationLine['error']
			>({
				method: 'get',
				url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Поиск
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export function useGetProjectAgreementOnSpecificationLine<
	TData = GetProjectAgreementOnSpecificationLine['response'],
	TQueryData = GetProjectAgreementOnSpecificationLine['response'],
	TQueryKey extends QueryKey = GetProjectAgreementOnSpecificationLineQueryKey,
>(
	lineId: GetProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: GetProjectAgreementOnSpecificationLinePathParams['agreementId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAgreementOnSpecificationLine['response'],
				GetProjectAgreementOnSpecificationLine['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAgreementOnSpecificationLine['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAgreementOnSpecificationLine['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectAgreementOnSpecificationLineQueryKey(lineId, agreementId);
	const query = useQuery({
		...(getProjectAgreementOnSpecificationLineQueryOptions(
			lineId,
			agreementId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<
		TData,
		GetProjectAgreementOnSpecificationLine['error']
	> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
