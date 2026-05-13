import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateNotificationMutationRequest,
	UpdateNotificationMutationResponse,
	UpdateNotificationPathParams,
} from '../../types/notifications/UpdateNotification';

type UpdateNotificationClient = typeof client<
	UpdateNotificationMutationResponse,
	Error,
	UpdateNotificationMutationRequest
>;
type UpdateNotification = {
	data: UpdateNotificationMutationResponse;
	error: Error;
	request: UpdateNotificationMutationRequest;
	pathParams: UpdateNotificationPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateNotificationMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateNotificationClient>[0]>;
		return: Awaited<ReturnType<UpdateNotificationClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/notifications/:id
 */
export function useUpdateNotification(
	options: {
		mutation?: UseMutationOptions<
			UpdateNotification['response'],
			UpdateNotification['error'],
			{
				id: UpdateNotificationPathParams['id'];
				data?: UpdateNotification['request'];
			}
		>;
		client?: UpdateNotification['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateNotification',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateNotification['data'],
				UpdateNotification['error'],
				UpdateNotification['request']
			>({
				method: 'patch',
				url: `/api/notifications/${id}`,
				data,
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
