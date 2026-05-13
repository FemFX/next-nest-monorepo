import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreatePlanPaymentMutationRequest,
	CreatePlanPaymentMutationResponse,
} from '../../types/planPayments/CreatePlanPayment';

type CreatePlanPaymentClient = typeof client<
	CreatePlanPaymentMutationResponse,
	Error,
	CreatePlanPaymentMutationRequest
>;
type CreatePlanPayment = {
	data: CreatePlanPaymentMutationResponse;
	error: Error;
	request: CreatePlanPaymentMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreatePlanPaymentMutationResponse;
	client: {
		parameters: Partial<Parameters<CreatePlanPaymentClient>[0]>;
		return: Awaited<ReturnType<CreatePlanPaymentClient>>;
	};
};
/**
 * @description Создание нового планового платежа.
 * @summary Создать
 * @link /api/plan-payments
 */
export function useCreatePlanPayment(
	options: {
		mutation?: UseMutationOptions<
			CreatePlanPayment['response'],
			CreatePlanPayment['error'],
			{
				data: CreatePlanPayment['request'];
			}
		>;
		client?: CreatePlanPayment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreatePlanPayment',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreatePlanPayment['data'],
				CreatePlanPayment['error'],
				CreatePlanPayment['request']
			>({
				method: 'post',
				url: '/api/plan-payments',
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
