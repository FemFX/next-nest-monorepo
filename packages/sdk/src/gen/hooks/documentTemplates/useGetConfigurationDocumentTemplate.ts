import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetConfigurationDocumentTemplatePathParams,
	GetConfigurationDocumentTemplateQueryResponse,
} from '../../types/documentTemplates/GetConfigurationDocumentTemplate';

type GetConfigurationDocumentTemplateClient = typeof client<
	GetConfigurationDocumentTemplateQueryResponse,
	Error,
	never
>;
type GetConfigurationDocumentTemplate = {
	data: GetConfigurationDocumentTemplateQueryResponse;
	error: Error;
	request: never;
	pathParams: GetConfigurationDocumentTemplatePathParams;
	queryParams: never;
	headerParams: never;
	response: GetConfigurationDocumentTemplateQueryResponse;
	client: {
		parameters: Partial<Parameters<GetConfigurationDocumentTemplateClient>[0]>;
		return: Awaited<ReturnType<GetConfigurationDocumentTemplateClient>>;
	};
};
export const getConfigurationDocumentTemplateQueryKey = (
	id: GetConfigurationDocumentTemplatePathParams['id'],
) => [{ url: '/api/document-templates/:id', params: { id: id } }] as const;
export type GetConfigurationDocumentTemplateQueryKey = ReturnType<
	typeof getConfigurationDocumentTemplateQueryKey
>;
export function getConfigurationDocumentTemplateQueryOptions(
	id: GetConfigurationDocumentTemplatePathParams['id'],
	options: GetConfigurationDocumentTemplate['client']['parameters'] = {},
) {
	const queryKey = getConfigurationDocumentTemplateQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetConfigurationDocumentTemplate['data'],
				GetConfigurationDocumentTemplate['error']
			>({
				method: 'get',
				url: `/api/document-templates/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретный шаблон документа по идентификатору.
 * @summary Найти
 * @link /api/document-templates/:id
 */
export function useGetConfigurationDocumentTemplate<
	TData = GetConfigurationDocumentTemplate['response'],
	TQueryData = GetConfigurationDocumentTemplate['response'],
	TQueryKey extends QueryKey = GetConfigurationDocumentTemplateQueryKey,
>(
	id: GetConfigurationDocumentTemplatePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetConfigurationDocumentTemplate['response'],
				GetConfigurationDocumentTemplate['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetConfigurationDocumentTemplate['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetConfigurationDocumentTemplate['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getConfigurationDocumentTemplateQueryKey(id);
	const query = useQuery({
		...(getConfigurationDocumentTemplateQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetConfigurationDocumentTemplate['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
