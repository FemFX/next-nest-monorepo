import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeletePaymentStageMutationResponse,
	DeletePaymentStagePathParams,
} from '../../types/paymentStages/DeletePaymentStage';

type DeletePaymentStageClient = typeof client<
	DeletePaymentStageMutationResponse,
	Error,
	never
>;
type DeletePaymentStage = {
	data: DeletePaymentStageMutationResponse;
	error: Error;
	request: never;
	pathParams: DeletePaymentStagePathParams;
	queryParams: never;
	headerParams: never;
	response: DeletePaymentStageMutationResponse;
	client: {
		parameters: Partial<Parameters<DeletePaymentStageClient>[0]>;
		return: Awaited<ReturnType<DeletePaymentStageClient>>;
	};
};
/**
 * @description Удаление планового платежа.
 * @summary Удалить
 * @link /api/payment-stages/:id
 */
export function useDeletePaymentStage(
	options: {
		mutation?: UseMutationOptions<
			DeletePaymentStage['response'],
			DeletePaymentStage['error'],
			{
				id: DeletePaymentStagePathParams['id'];
			}
		>;
		client?: DeletePaymentStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeletePaymentStage',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeletePaymentStage['data'],
				DeletePaymentStage['error'],
				DeletePaymentStage['request']
			>({
				method: 'delete',
				url: `/api/payment-stages/${id}`,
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
