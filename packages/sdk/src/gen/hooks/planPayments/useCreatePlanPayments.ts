import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreatePlanPaymentsMutationRequest,
	CreatePlanPaymentsMutationResponse,
} from '../../types/planPayments/CreatePlanPayments';

type CreatePlanPaymentsClient = typeof client<
	CreatePlanPaymentsMutationResponse,
	Error,
	CreatePlanPaymentsMutationRequest
>;
type CreatePlanPayments = {
	data: CreatePlanPaymentsMutationResponse;
	error: Error;
	request: CreatePlanPaymentsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreatePlanPaymentsMutationResponse;
	client: {
		parameters: Partial<Parameters<CreatePlanPaymentsClient>[0]>;
		return: Awaited<ReturnType<CreatePlanPaymentsClient>>;
	};
};
/**
 * @description Создание нескольких плановых платежей.
 * @summary Создать несколько
 * @link /api/plan-payments/bulk
 */
export function useCreatePlanPayments(
	options: {
		mutation?: UseMutationOptions<
			CreatePlanPayments['response'],
			CreatePlanPayments['error'],
			{
				data: CreatePlanPayments['request'];
			}
		>;
		client?: CreatePlanPayments['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreatePlanPayments',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreatePlanPayments['data'],
				CreatePlanPayments['error'],
				CreatePlanPayments['request']
			>({
				method: 'post',
				url: '/api/plan-payments/bulk',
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
