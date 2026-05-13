import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetAttachmentPathParams,
	GetAttachmentQueryResponse,
} from '../../types/attachments/GetAttachment';

type GetAttachmentClient = typeof client<
	GetAttachmentQueryResponse,
	Error,
	never
>;
type GetAttachment = {
	data: GetAttachmentQueryResponse;
	error: Error;
	request: never;
	pathParams: GetAttachmentPathParams;
	queryParams: never;
	headerParams: never;
	response: GetAttachmentQueryResponse;
	client: {
		parameters: Partial<Parameters<GetAttachmentClient>[0]>;
		return: Awaited<ReturnType<GetAttachmentClient>>;
	};
};
export const getAttachmentQueryKey = (id: GetAttachmentPathParams['id']) =>
	[{ url: '/api/attachments/:id', params: { id: id } }] as const;
export type GetAttachmentQueryKey = ReturnType<typeof getAttachmentQueryKey>;
export function getAttachmentQueryOptions(
	id: GetAttachmentPathParams['id'],
	options: GetAttachment['client']['parameters'] = {},
) {
	const queryKey = getAttachmentQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetAttachment['data'], GetAttachment['error']>({
				method: 'get',
				url: `/api/attachments/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/attachments/:id
 */
export function useGetAttachment<
	TData = GetAttachment['response'],
	TQueryData = GetAttachment['response'],
	TQueryKey extends QueryKey = GetAttachmentQueryKey,
>(
	id: GetAttachmentPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetAttachment['response'],
				GetAttachment['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetAttachment['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetAttachment['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getAttachmentQueryKey(id);
	const query = useQuery({
		...(getAttachmentQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetAttachment['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
