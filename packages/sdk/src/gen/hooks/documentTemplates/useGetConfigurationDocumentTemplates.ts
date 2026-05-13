import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetConfigurationDocumentTemplatesQueryResponse } from '../../types/documentTemplates/GetConfigurationDocumentTemplates';

type GetConfigurationDocumentTemplatesClient = typeof client<
	GetConfigurationDocumentTemplatesQueryResponse,
	Error,
	never
>;
type GetConfigurationDocumentTemplates = {
	data: GetConfigurationDocumentTemplatesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetConfigurationDocumentTemplatesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetConfigurationDocumentTemplatesClient>[0]>;
		return: Awaited<ReturnType<GetConfigurationDocumentTemplatesClient>>;
	};
};
export const getConfigurationDocumentTemplatesQueryKey = () =>
	[{ url: '/api/document-templates' }] as const;
export type GetConfigurationDocumentTemplatesQueryKey = ReturnType<
	typeof getConfigurationDocumentTemplatesQueryKey
>;
export function getConfigurationDocumentTemplatesQueryOptions(
	options: GetConfigurationDocumentTemplates['client']['parameters'] = {},
) {
	const queryKey = getConfigurationDocumentTemplatesQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetConfigurationDocumentTemplates['data'],
				GetConfigurationDocumentTemplates['error']
			>({
				method: 'get',
				url: '/api/document-templates',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка шаблонов документов.
 * @summary Список
 * @link /api/document-templates
 */
export function useGetConfigurationDocumentTemplates<
	TData = GetConfigurationDocumentTemplates['response'],
	TQueryData = GetConfigurationDocumentTemplates['response'],
	TQueryKey extends QueryKey = GetConfigurationDocumentTemplatesQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetConfigurationDocumentTemplates['response'],
				GetConfigurationDocumentTemplates['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetConfigurationDocumentTemplates['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetConfigurationDocumentTemplates['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getConfigurationDocumentTemplatesQueryKey();
	const query = useQuery({
		...(getConfigurationDocumentTemplatesQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetConfigurationDocumentTemplates['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
