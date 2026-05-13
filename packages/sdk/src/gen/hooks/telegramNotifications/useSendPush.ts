import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type { SendPushMutationResponse } from '../../types/telegramNotifications/SendPush';

type SendPushClient = typeof client<SendPushMutationResponse, Error, never>;
type SendPush = {
	data: SendPushMutationResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: SendPushMutationResponse;
	client: {
		parameters: Partial<Parameters<SendPushClient>[0]>;
		return: Awaited<ReturnType<SendPushClient>>;
	};
};
/**
 * @link /api/telegram-notifications/push
 */
export function useSendPush(
	options: {
		mutation?: UseMutationOptions<SendPush['response'], SendPush['error']>;
		client?: SendPush['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useSendPush');
	return useMutation({
		mutationFn: async () => {
			const res = await client<SendPush['data'], SendPush['error'], void>({
				method: 'post',
				url: '/api/telegram-notifications/push',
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
