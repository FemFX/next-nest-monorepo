import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UnlinkOAuthAccountMutationResponse,
	UnlinkOAuthAccountPathParams,
} from '../../types/oauthAccounts/UnlinkOAuthAccount';

type UnlinkOAuthAccountClient = typeof client<
	UnlinkOAuthAccountMutationResponse,
	Error,
	never
>;
type UnlinkOAuthAccount = {
	data: UnlinkOAuthAccountMutationResponse;
	error: Error;
	request: never;
	pathParams: UnlinkOAuthAccountPathParams;
	queryParams: never;
	headerParams: never;
	response: UnlinkOAuthAccountMutationResponse;
	client: {
		parameters: Partial<Parameters<UnlinkOAuthAccountClient>[0]>;
		return: Awaited<ReturnType<UnlinkOAuthAccountClient>>;
	};
};
/**
 * @summary Отвязать аккаунт
 * @link /api/oauth/accounts/:providerId/:providerUserId
 */
export function useUnlinkOAuthAccount(
	options: {
		mutation?: UseMutationOptions<
			UnlinkOAuthAccount['response'],
			UnlinkOAuthAccount['error'],
			{
				providerUserId: UnlinkOAuthAccountPathParams['providerUserId'];
				providerId: UnlinkOAuthAccountPathParams['providerId'];
			}
		>;
		client?: UnlinkOAuthAccount['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUnlinkOAuthAccount',
	);
	return useMutation({
		mutationFn: async ({ providerUserId, providerId }) => {
			const res = await client<
				UnlinkOAuthAccount['data'],
				UnlinkOAuthAccount['error'],
				UnlinkOAuthAccount['request']
			>({
				method: 'delete',
				url: `/api/oauth/accounts/${providerId}/${providerUserId}`,
				...clientOptions,
			});
			return res.data;
		},
		...mutationOptions,
		onSuccess: async (...args) => {
			const [argData, ...argsRest] = args;
			if (invalidationOnSuccess)
				await invalidationOnSuccess(argData, ...argsRest);
			if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args);
		},
	});
}
