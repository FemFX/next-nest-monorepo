import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	LinkOAuthAccountCallbackPathParams,
	LinkOAuthAccountCallbackQueryParams,
	LinkOAuthAccountCallbackQueryResponse,
} from '../../types/oauthAccounts/LinkOAuthAccountCallback';

type LinkOAuthAccountCallbackClient = typeof client<
	LinkOAuthAccountCallbackQueryResponse,
	Error,
	never
>;
type LinkOAuthAccountCallback = {
	data: LinkOAuthAccountCallbackQueryResponse;
	error: Error;
	request: never;
	pathParams: LinkOAuthAccountCallbackPathParams;
	queryParams: LinkOAuthAccountCallbackQueryParams;
	headerParams: never;
	response: LinkOAuthAccountCallbackQueryResponse;
	client: {
		parameters: Partial<Parameters<LinkOAuthAccountCallbackClient>[0]>;
		return: Awaited<ReturnType<LinkOAuthAccountCallbackClient>>;
	};
};
export const linkOAuthAccountCallbackQueryKey = (
	provider: LinkOAuthAccountCallbackPathParams['provider'],
	params?: LinkOAuthAccountCallback['queryParams'],
) =>
	[
		{
			url: '/api/oauth/accounts/:provider/callback',
			params: { provider: provider },
		},
		...(params ? [params] : []),
	] as const;
export type LinkOAuthAccountCallbackQueryKey = ReturnType<
	typeof linkOAuthAccountCallbackQueryKey
>;
export function linkOAuthAccountCallbackQueryOptions(
	provider: LinkOAuthAccountCallbackPathParams['provider'],
	params?: LinkOAuthAccountCallback['queryParams'],
	options: LinkOAuthAccountCallback['client']['parameters'] = {},
) {
	const queryKey = linkOAuthAccountCallbackQueryKey(provider, params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				LinkOAuthAccountCallback['data'],
				LinkOAuthAccountCallback['error']
			>({
				method: 'get',
				url: `/api/oauth/accounts/${provider}/callback`,
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Привязать аккаунт (callback)
 * @link /api/oauth/accounts/:provider/callback
 */
export function useLinkOAuthAccountCallback<
	TData = LinkOAuthAccountCallback['response'],
	TQueryData = LinkOAuthAccountCallback['response'],
	TQueryKey extends QueryKey = LinkOAuthAccountCallbackQueryKey,
>(
	provider: LinkOAuthAccountCallbackPathParams['provider'],
	params?: LinkOAuthAccountCallback['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				LinkOAuthAccountCallback['response'],
				LinkOAuthAccountCallback['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: LinkOAuthAccountCallback['client']['parameters'];
	} = {},
): UseQueryResult<TData, LinkOAuthAccountCallback['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		linkOAuthAccountCallbackQueryKey(provider, params);
	const query = useQuery({
		...(linkOAuthAccountCallbackQueryOptions(
			provider,
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, LinkOAuthAccountCallback['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
