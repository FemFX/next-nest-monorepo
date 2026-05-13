import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type { SendNotificationMutationResponse } from '../../types/pusher/SendNotification';

type SendNotificationClient = typeof client<
	SendNotificationMutationResponse,
	Error,
	never
>;
type SendNotification = {
	data: SendNotificationMutationResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: SendNotificationMutationResponse;
	client: {
		parameters: Partial<Parameters<SendNotificationClient>[0]>;
		return: Awaited<ReturnType<SendNotificationClient>>;
	};
};
/**
 * @link /api/pusher/notifications/send
 */
export function useSendNotification(
	options: {
		mutation?: UseMutationOptions<
			SendNotification['response'],
			SendNotification['error']
		>;
		client?: SendNotification['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useSendNotification',
	);
	return useMutation({
		mutationFn: async () => {
			const res = await client<
				SendNotification['data'],
				SendNotification['error'],
				void
			>({
				method: 'post',
				url: '/api/pusher/notifications/send',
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
