import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	DownloadAttachmentsAsZipQueryParams,
	DownloadAttachmentsAsZipQueryResponse,
} from '../../types/attachments/DownloadAttachmentsAsZip';

type DownloadAttachmentsAsZipClient = typeof client<
	DownloadAttachmentsAsZipQueryResponse,
	Error,
	never
>;
type DownloadAttachmentsAsZip = {
	data: DownloadAttachmentsAsZipQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: DownloadAttachmentsAsZipQueryParams;
	headerParams: never;
	response: DownloadAttachmentsAsZipQueryResponse;
	client: {
		parameters: Partial<Parameters<DownloadAttachmentsAsZipClient>[0]>;
		return: Awaited<ReturnType<DownloadAttachmentsAsZipClient>>;
	};
};
export const downloadAttachmentsAsZipQueryKey = (
	params?: DownloadAttachmentsAsZip['queryParams'],
) =>
	[
		{ url: '/api/attachments/download-zip' },
		...(params ? [params] : []),
	] as const;
export type DownloadAttachmentsAsZipQueryKey = ReturnType<
	typeof downloadAttachmentsAsZipQueryKey
>;
export function downloadAttachmentsAsZipQueryOptions(
	params?: DownloadAttachmentsAsZip['queryParams'],
	options: DownloadAttachmentsAsZip['client']['parameters'] = {},
) {
	const queryKey = downloadAttachmentsAsZipQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				DownloadAttachmentsAsZip['data'],
				DownloadAttachmentsAsZip['error']
			>({
				method: 'get',
				url: '/api/attachments/download-zip',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Скачать в zip
 * @link /api/attachments/download-zip
 */
export function useDownloadAttachmentsAsZip<
	TData = DownloadAttachmentsAsZip['response'],
	TQueryData = DownloadAttachmentsAsZip['response'],
	TQueryKey extends QueryKey = DownloadAttachmentsAsZipQueryKey,
>(
	params?: DownloadAttachmentsAsZip['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				DownloadAttachmentsAsZip['response'],
				DownloadAttachmentsAsZip['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: DownloadAttachmentsAsZip['client']['parameters'];
	} = {},
): UseQueryResult<TData, DownloadAttachmentsAsZip['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? downloadAttachmentsAsZipQueryKey(params);
	const query = useQuery({
		...(downloadAttachmentsAsZipQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, DownloadAttachmentsAsZip['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
