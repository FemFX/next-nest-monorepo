import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	LinkOAuthAccountPathParams,
	LinkOAuthAccountQueryResponse,
} from '../../types/oauthAccounts/LinkOAuthAccount';

type LinkOAuthAccountClient = typeof client<
	LinkOAuthAccountQueryResponse,
	Error,
	never
>;
type LinkOAuthAccount = {
	data: LinkOAuthAccountQueryResponse;
	error: Error;
	request: never;
	pathParams: LinkOAuthAccountPathParams;
	queryParams: never;
	headerParams: never;
	response: LinkOAuthAccountQueryResponse;
	client: {
		parameters: Partial<Parameters<LinkOAuthAccountClient>[0]>;
		return: Awaited<ReturnType<LinkOAuthAccountClient>>;
	};
};
export const linkOAuthAccountQueryKey = (
	provider: LinkOAuthAccountPathParams['provider'],
) =>
	[
		{ url: '/api/oauth/accounts/:provider', params: { provider: provider } },
	] as const;
export type LinkOAuthAccountQueryKey = ReturnType<
	typeof linkOAuthAccountQueryKey
>;
export function linkOAuthAccountQueryOptions(
	provider: LinkOAuthAccountPathParams['provider'],
	options: LinkOAuthAccount['client']['parameters'] = {},
) {
	const queryKey = linkOAuthAccountQueryKey(provider);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				LinkOAuthAccount['data'],
				LinkOAuthAccount['error']
			>({
				method: 'get',
				url: `/api/oauth/accounts/${provider}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Привязать аккаунт
 * @link /api/oauth/accounts/:provider
 */
export function useLinkOAuthAccount<
	TData = LinkOAuthAccount['response'],
	TQueryData = LinkOAuthAccount['response'],
	TQueryKey extends QueryKey = LinkOAuthAccountQueryKey,
>(
	provider: LinkOAuthAccountPathParams['provider'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				LinkOAuthAccount['response'],
				LinkOAuthAccount['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: LinkOAuthAccount['client']['parameters'];
	} = {},
): UseQueryResult<TData, LinkOAuthAccount['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? linkOAuthAccountQueryKey(provider);
	const query = useQuery({
		...(linkOAuthAccountQueryOptions(
			provider,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, LinkOAuthAccount['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
