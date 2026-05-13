import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdatePaymentStageMutationRequest,
	UpdatePaymentStageMutationResponse,
	UpdatePaymentStagePathParams,
} from '../../types/paymentStages/UpdatePaymentStage';

type UpdatePaymentStageClient = typeof client<
	UpdatePaymentStageMutationResponse,
	Error,
	UpdatePaymentStageMutationRequest
>;
type UpdatePaymentStage = {
	data: UpdatePaymentStageMutationResponse;
	error: Error;
	request: UpdatePaymentStageMutationRequest;
	pathParams: UpdatePaymentStagePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdatePaymentStageMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdatePaymentStageClient>[0]>;
		return: Awaited<ReturnType<UpdatePaymentStageClient>>;
	};
};
/**
 * @description Разбить плановый платеж на несколько по идентификатору.
 * @summary Разбить
 * @link /api/payment-stages/:id
 */
export function useUpdatePaymentStage(
	options: {
		mutation?: UseMutationOptions<
			UpdatePaymentStage['response'],
			UpdatePaymentStage['error'],
			{
				id: UpdatePaymentStagePathParams['id'];
				data?: UpdatePaymentStage['request'];
			}
		>;
		client?: UpdatePaymentStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdatePaymentStage',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdatePaymentStage['data'],
				UpdatePaymentStage['error'],
				UpdatePaymentStage['request']
			>({
				method: 'patch',
				url: `/api/payment-stages/${id}`,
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
