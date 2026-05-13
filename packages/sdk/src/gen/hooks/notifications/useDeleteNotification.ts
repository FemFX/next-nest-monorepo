import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteNotificationMutationResponse,
	DeleteNotificationPathParams,
} from '../../types/notifications/DeleteNotification';

type DeleteNotificationClient = typeof client<
	DeleteNotificationMutationResponse,
	Error,
	never
>;
type DeleteNotification = {
	data: DeleteNotificationMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteNotificationPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteNotificationMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteNotificationClient>[0]>;
		return: Awaited<ReturnType<DeleteNotificationClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/notifications/:id
 */
export function useDeleteNotification(
	options: {
		mutation?: UseMutationOptions<
			DeleteNotification['response'],
			DeleteNotification['error'],
			{
				id: DeleteNotificationPathParams['id'];
			}
		>;
		client?: DeleteNotification['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteNotification',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteNotification['data'],
				DeleteNotification['error'],
				DeleteNotification['request']
			>({
				method: 'delete',
				url: `/api/notifications/${id}`,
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
