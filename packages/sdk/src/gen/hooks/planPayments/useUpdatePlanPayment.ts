import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdatePlanPaymentMutationRequest,
	UpdatePlanPaymentMutationResponse,
	UpdatePlanPaymentPathParams,
} from '../../types/planPayments/UpdatePlanPayment';

type UpdatePlanPaymentClient = typeof client<
	UpdatePlanPaymentMutationResponse,
	Error,
	UpdatePlanPaymentMutationRequest
>;
type UpdatePlanPayment = {
	data: UpdatePlanPaymentMutationResponse;
	error: Error;
	request: UpdatePlanPaymentMutationRequest;
	pathParams: UpdatePlanPaymentPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdatePlanPaymentMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdatePlanPaymentClient>[0]>;
		return: Awaited<ReturnType<UpdatePlanPaymentClient>>;
	};
};
/**
 * @description Обновление существующего планового платежа.
 * @summary Обновить
 * @link /api/plan-payments/:id
 */
export function useUpdatePlanPayment(
	options: {
		mutation?: UseMutationOptions<
			UpdatePlanPayment['response'],
			UpdatePlanPayment['error'],
			{
				id: UpdatePlanPaymentPathParams['id'];
				data?: UpdatePlanPayment['request'];
			}
		>;
		client?: UpdatePlanPayment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdatePlanPayment',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdatePlanPayment['data'],
				UpdatePlanPayment['error'],
				UpdatePlanPayment['request']
			>({
				method: 'patch',
				url: `/api/plan-payments/${id}`,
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
