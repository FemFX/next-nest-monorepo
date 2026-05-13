import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreatePaymentStagesMutationRequest,
	CreatePaymentStagesMutationResponse,
} from '../../types/paymentStages/CreatePaymentStages';

type CreatePaymentStagesClient = typeof client<
	CreatePaymentStagesMutationResponse,
	Error,
	CreatePaymentStagesMutationRequest
>;
type CreatePaymentStages = {
	data: CreatePaymentStagesMutationResponse;
	error: Error;
	request: CreatePaymentStagesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreatePaymentStagesMutationResponse;
	client: {
		parameters: Partial<Parameters<CreatePaymentStagesClient>[0]>;
		return: Awaited<ReturnType<CreatePaymentStagesClient>>;
	};
};
/**
 * @description Создание нескольких плановых платежей.
 * @summary Создать несколько
 * @link /api/payment-stages/bulk
 */
export function useCreatePaymentStages(
	options: {
		mutation?: UseMutationOptions<
			CreatePaymentStages['response'],
			CreatePaymentStages['error'],
			{
				data: CreatePaymentStages['request'];
			}
		>;
		client?: CreatePaymentStages['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreatePaymentStages',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreatePaymentStages['data'],
				CreatePaymentStages['error'],
				CreatePaymentStages['request']
			>({
				method: 'post',
				url: '/api/payment-stages/bulk',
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
