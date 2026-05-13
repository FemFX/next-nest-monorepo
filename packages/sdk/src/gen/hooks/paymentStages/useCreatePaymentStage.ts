import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreatePaymentStageMutationRequest,
	CreatePaymentStageMutationResponse,
} from '../../types/paymentStages/CreatePaymentStage';

type CreatePaymentStageClient = typeof client<
	CreatePaymentStageMutationResponse,
	Error,
	CreatePaymentStageMutationRequest
>;
type CreatePaymentStage = {
	data: CreatePaymentStageMutationResponse;
	error: Error;
	request: CreatePaymentStageMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreatePaymentStageMutationResponse;
	client: {
		parameters: Partial<Parameters<CreatePaymentStageClient>[0]>;
		return: Awaited<ReturnType<CreatePaymentStageClient>>;
	};
};
/**
 * @description Создание нового планового платежа.
 * @summary Создать
 * @link /api/payment-stages
 */
export function useCreatePaymentStage(
	options: {
		mutation?: UseMutationOptions<
			CreatePaymentStage['response'],
			CreatePaymentStage['error'],
			{
				data: CreatePaymentStage['request'];
			}
		>;
		client?: CreatePaymentStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreatePaymentStage',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreatePaymentStage['data'],
				CreatePaymentStage['error'],
				CreatePaymentStage['request']
			>({
				method: 'post',
				url: '/api/payment-stages',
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
