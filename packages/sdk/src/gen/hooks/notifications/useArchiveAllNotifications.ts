import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type { ArchiveAllNotificationsMutationResponse } from '../../types/notifications/ArchiveAllNotifications';

type ArchiveAllNotificationsClient = typeof client<
	ArchiveAllNotificationsMutationResponse,
	Error,
	never
>;
type ArchiveAllNotifications = {
	data: ArchiveAllNotificationsMutationResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ArchiveAllNotificationsMutationResponse;
	client: {
		parameters: Partial<Parameters<ArchiveAllNotificationsClient>[0]>;
		return: Awaited<ReturnType<ArchiveAllNotificationsClient>>;
	};
};
/**
 * @summary Архивировать все
 * @link /api/notifications/archive-all
 */
export function useArchiveAllNotifications(
	options: {
		mutation?: UseMutationOptions<
			ArchiveAllNotifications['response'],
			ArchiveAllNotifications['error']
		>;
		client?: ArchiveAllNotifications['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useArchiveAllNotifications',
	);
	return useMutation({
		mutationFn: async () => {
			const res = await client<
				ArchiveAllNotifications['data'],
				ArchiveAllNotifications['error'],
				void
			>({
				method: 'post',
				url: '/api/notifications/archive-all',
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
