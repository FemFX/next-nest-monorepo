import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetAttachmentsQueryParams,
	GetAttachmentsQueryResponse,
} from '../../types/attachments/GetAttachments';

type GetAttachmentsClient = typeof client<
	GetAttachmentsQueryResponse,
	Error,
	never
>;
type GetAttachments = {
	data: GetAttachmentsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetAttachmentsQueryParams;
	headerParams: never;
	response: GetAttachmentsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetAttachmentsClient>[0]>;
		return: Awaited<ReturnType<GetAttachmentsClient>>;
	};
};
export const getAttachmentsQueryKey = (
	params?: GetAttachments['queryParams'],
) => [{ url: '/api/attachments' }, ...(params ? [params] : [])] as const;
export type GetAttachmentsQueryKey = ReturnType<typeof getAttachmentsQueryKey>;
export function getAttachmentsQueryOptions(
	params?: GetAttachments['queryParams'],
	options: GetAttachments['client']['parameters'] = {},
) {
	const queryKey = getAttachmentsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetAttachments['data'], GetAttachments['error']>(
				{
					method: 'get',
					url: '/api/attachments',
					params,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/attachments
 */
export function useGetAttachments<
	TData = GetAttachments['response'],
	TQueryData = GetAttachments['response'],
	TQueryKey extends QueryKey = GetAttachmentsQueryKey,
>(
	params?: GetAttachments['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetAttachments['response'],
				GetAttachments['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetAttachments['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetAttachments['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getAttachmentsQueryKey(params);
	const query = useQuery({
		...(getAttachmentsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetAttachments['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
